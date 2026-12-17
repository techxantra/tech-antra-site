"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion, useAnimate, useReducedMotion } from "motion/react";
import { ArrowUpRight, Check, X } from "lucide-react";
import { enquiries, isEnquiryType, type EnquiryType } from "@/content/enquiry";
import { offerById } from "@/content/offers";
import { solutions } from "@/content/solutions";
import { industries } from "@/content/industries";
import { useMotionPaused } from "@/lib/motion";
import { cn } from "@/lib/utils";

const ease = [0.16, 1, 0.3, 1] as const;
const MAX_MESSAGE = 2000;
const MIN_MESSAGE = 10;

function Req() {
  return (
    <span aria-hidden="true" className="text-fg">
      {" "}
      *
    </span>
  );
}

/* Field boundary ≥3:1 (WCAG 1.4.11); focus darkens and thickens the line (2.4.7). */
const input =
  "w-full rounded-none border-0 border-b border-fg/50 bg-transparent px-0 py-3 text-lg text-fg transition-[border-color,box-shadow] focus:border-fg focus:shadow-[0_1px_0_0_var(--color-fg)] focus:outline-none";

/** What the visitor arrived asking about: a specific service or solution, and/or a sector. */
type Context = {
  request?: { kind: "offer" | "solution"; id: string; title: string; enquiry: EnquiryType };
  sector?: { id: string; name: string };
};

export function EnquiryFormWithParams() {
  const params = useSearchParams();
  const offer = offerById(params.get("offer"));
  const solution = solutions.find((s) => s.id === params.get("solution"));
  const sector = industries.find((i) => i.id === params.get("sector"));
  const t = params.get("type");

  const context: Context = {
    request: offer
      ? { kind: "offer", id: offer.id, title: offer.title, enquiry: offer.enquiry }
      : solution
        ? { kind: "solution", id: solution.id, title: solution.title, enquiry: solution.enquiry }
        : undefined,
    sector: sector ? { id: sector.id, name: sector.name } : undefined,
  };
  const initialType = context.request?.enquiry ?? (isEnquiryType(t) ? t : undefined);
  // Re-mount when the link changes, so a new preselection always applies.
  return <EnquiryForm key={params.toString()} initialType={initialType} context={context} />;
}

/**
 * The contact form, kept deliberately short: a name, one way to reach you and
 * a message. Topic chips are optional and only help route the message.
 */
export function EnquiryForm({ initialType, context = {} }: { initialType?: EnquiryType; context?: Context }) {
  const id = useId();
  const [types, setTypes] = useState<EnquiryType[]>(initialType ? [initialType] : []);
  const [length, setLength] = useState(0);
  // Spam guard: bots submit within moments of the page loading.
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);
  const [request, setRequest] = useState(context.request);
  const [sector, setSector] = useState(context.sector);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState<{ name: string; reference: string }>();
  const emailRef = useRef<HTMLInputElement>(null);

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const data: Record<string, string | string[] | number> = Object.fromEntries(
      [...form.keys()].filter((k) => k !== "type").map((k) => [k, String(form.get(k))]),
    );
    data.type = form.getAll("type").map(String);
    data.openedAt = openedAt.current;
    const text = (k: string) => String(data[k] ?? "").trim();
    if (!text("email") && !text("phone")) {
      setMessage("Please provide at least one contact method: email or phone.");
      setState("error");
      emailRef.current?.focus();
      return;
    }
    if (!request && text("message").length < MIN_MESSAGE) {
      setMessage(`Please tell us a little more (at least ${MIN_MESSAGE} characters).`);
      setState("error");
      e.currentTarget.querySelector<HTMLTextAreaElement>("textarea")?.focus();
      return;
    }
    setState("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error ?? "Something went wrong.");
      setSent({ name: text("name").split(/\s+/)[0] ?? "", reference: json.reference });
      setState("sent");
    } catch (err) {
      setMessage(err instanceof Error ? err.message : "Something went wrong.");
      setState("error");
    }
  }

  if (state === "sent" && sent)
    return (
      <Sent
        name={sent.name}
        reference={sent.reference}
        onReset={() => {
          setSent(undefined);
          setState("idle");
        }}
      />
    );

  return (
    <form onSubmit={onSubmit} aria-describedby={`${id}-note`}>
      {(request || sector) && (
        <div className="mb-10 flex items-start justify-between gap-6 border border-fg/50 p-5">
          <div>
            <p className="label text-subtle">You&rsquo;re asking about</p>
            {request && <p className="mt-1.5 text-lg">{request.title}</p>}
            {sector && <p className={cn("text-mute", request ? "mt-1 text-sm" : "mt-1.5 text-lg text-fg")}>{sector.name}</p>}
          </div>
          <button
            type="button"
            onClick={() => {
              setRequest(undefined);
              setSector(undefined);
            }}
            className="inline-flex min-h-10 shrink-0 items-center gap-1.5 text-sm text-mute hover:text-fg"
          >
            <X className="size-4" aria-hidden="true" />
            Clear<span className="sr-only"> this selection</span>
          </button>
          {request && <input type="hidden" name={request.kind} value={request.id} />}
          {sector && <input type="hidden" name="sector" value={sector.id} />}
        </div>
      )}

      <fieldset aria-describedby={`${id}-types-hint`}>
        <legend className="text-xl">What are you looking for?</legend>
        <p id={`${id}-types-hint`} className="mt-1 mb-5 text-sm text-mute">
          Select all that apply.{" "}
          <span aria-live="polite">{types.length > 0 && `${types.length} selected.`}</span>
        </p>
        <div className="flex flex-wrap gap-2">
          {enquiries.map((e) => (
            <label key={e.type} className="cursor-pointer">
              <input
                type="checkbox"
                name="type"
                value={e.type}
                checked={types.includes(e.type)}
                onChange={(ev) =>
                  setTypes((t) => (ev.target.checked ? [...t, e.type] : t.filter((x) => x !== e.type)))
                }
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-fg/50 px-4 py-2 text-[0.95rem] transition-colors peer-checked:border-fg peer-checked:bg-fg peer-checked:text-canvas peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent-fill hover:border-fg [&>svg]:hidden peer-checked:[&>svg]:block">
                <Check className="size-4" aria-hidden="true" />
                {e.label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-12 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <label htmlFor={`${id}-name`} className="sm:col-span-2">
          <span className="label mb-1 block text-mute">
            Full name
            <Req />
          </span>
          <input
            id={`${id}-name`}
            name="name"
            type="text"
            autoComplete="name"
            required
            placeholder="Enter your full name"
            className={input}
          />
        </label>
        <label htmlFor={`${id}-email`}>
          <span className="label mb-1 block text-mute">Email address</span>
          <input
            ref={emailRef}
            id={`${id}-email`}
            name="email"
            type="email"
            autoComplete="email"
            aria-describedby={`${id}-reach`}
            placeholder="you@company.com"
            className={input}
          />
        </label>
        <label htmlFor={`${id}-phone`}>
          <span className="label mb-1 block text-mute">Phone / WhatsApp</span>
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            autoComplete="tel"
            aria-describedby={`${id}-reach`}
            placeholder="+91"
            className={input}
          />
        </label>
        <p id={`${id}-reach`} className="-mt-5 text-sm text-mute sm:col-span-2">
          Please provide at least one contact method: email or phone.
        </p>
        <label htmlFor={`${id}-message`} className="sm:col-span-2">
          <span className="label mb-1 block text-mute">
            Your message
            {request ? " (optional)" : <Req />}
          </span>
          <textarea
            id={`${id}-message`}
            name="message"
            rows={5}
            required={!request}
            minLength={request ? undefined : MIN_MESSAGE}
            maxLength={MAX_MESSAGE}
            aria-describedby={`${id}-count`}
            onChange={(e) => setLength(e.target.value.length)}
            placeholder={
              request
                ? "Anything we should know, like quantities, location or timing."
                : "Tell us a little about your requirement, project goals or the solution you're looking for…"
            }
            className={cn(input, "resize-y")}
          />
          <span id={`${id}-count`} className="mt-2 block text-right text-sm text-mute tabular-nums">
            {length} / {MAX_MESSAGE}
          </span>
        </label>
      </div>

      {/* Honeypot — hidden from people, tempting to bots */}
      <div aria-hidden="true" className="absolute -left-[9999px]">
        <label>
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <p className="mt-10 text-sm text-mute">
        <span aria-hidden="true">* </span>Required fields<span className="sr-only">: full name and message</span>
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-6 border-t border-fg/50 pt-6">
        <p
          id={`${id}-note`}
          role={state === "error" ? "alert" : undefined}
          aria-live="polite"
          className={cn("max-w-md text-sm", state === "error" ? "font-medium text-fg" : "text-mute")}
        >
          {state === "error" ? (
            message
          ) : (
            <>
              Your information will only be used to respond to your enquiry. Read our{" "}
              <Link href="/privacy" className="link-line text-fg">
                Privacy Policy
              </Link>
              .
            </>
          )}
        </p>
        <button
          type="submit"
          disabled={state === "sending"}
          className="group inline-flex min-h-11 items-center gap-3 rounded-full border border-fg bg-fg px-7 py-3.5 text-[0.95rem] text-canvas transition-colors hover:border-accent-fill hover:bg-accent-fill hover:text-white disabled:opacity-60"
        >
          {state === "sending" ? "Sending…" : "Send message"}
          <ArrowUpRight className="size-4 transition-transform group-hover:rotate-45" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}

/**
 * After sending: the message folds into thirds, slips into an envelope, the
 * brand's blue point seals it, and it flies off. Then the thank-you.
 * Without motion, the thank-you appears straight away.
 */
function Sent({ name, reference, onReset }: { name: string; reference: string; onReset: () => void }) {
  const [scope, animate] = useAnimate();
  const reduce = useReducedMotion();
  const paused = useMotionPaused();
  const still = reduce || paused;
  const [flown, setFlown] = useState(false);
  const done = still || flown;
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (still) return;
    let live = true;
    const fold = { duration: 0.5, ease: [0.65, 0, 0.35, 1] as const };
    animate([
      ["[data-sheet]", { opacity: [0, 1], y: [24, 0] }, { duration: 0.55, ease }],
      ["[data-top-lines]", { opacity: 0 }, { duration: 0.2, at: "+0.2" }],
      ["[data-top]", { scaleY: [1, -1] }, { ...fold, at: "<" }],
      ["[data-bot-lines]", { opacity: 0 }, { duration: 0.2 }],
      ["[data-bot]", { scaleY: [1, -1] }, { ...fold, at: "<" }],
      ["[data-env]", { opacity: [0, 1] }, { duration: 0.35 }],
      ["[data-sheet]", { y: 46 }, { duration: 0.5, ease }],
      ["[data-flap]", { scaleY: [-1, 1] }, fold],
      ["[data-seal]", { scale: [0, 1.25, 1] }, { duration: 0.4 }],
      ["[data-plane]", { x: 360, y: -300, rotate: -16, scale: 0.3, opacity: [1, 1, 0] }, { duration: 0.95, ease: [0.55, 0, 0.8, 0.25], at: "+0.25" }],
    ]).then(() => live && setFlown(true));
    return () => {
      live = false;
    };
  }, [animate, still]);

  useEffect(() => {
    if (done) heading.current?.focus();
  }, [done]);

  return (
    <div ref={scope} className="relative flex min-h-[30rem] flex-col justify-center overflow-hidden border border-fg/50 p-8">
      <p role="status" className="sr-only">
        Message sent.
      </p>

      {!done && (
        <svg viewBox="0 0 320 260" className="mx-auto w-full max-w-sm" aria-hidden="true">
          <g data-plane style={{ transformBox: "fill-box", transformOrigin: "50% 50%" }}>
            <g data-env opacity="0">
              <rect x="88" y="110" width="144" height="90" rx="3" fill="var(--color-surface-2)" stroke="var(--color-fg)" strokeWidth="1.4" />
            </g>
            <g data-sheet>
              <g data-top style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
                <rect x="100" y="30" width="120" height="52" fill="var(--color-canvas)" stroke="var(--color-fg)" strokeWidth="1.4" />
                <g data-top-lines stroke="var(--color-mute)" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M112 46h70M112 58h96M112 70h84" />
                </g>
              </g>
              <rect x="100" y="82" width="120" height="52" fill="var(--color-canvas)" stroke="var(--color-fg)" strokeWidth="1.4" />
              <path d="M112 98h92M112 110h80M112 122h60" stroke="var(--color-mute)" strokeWidth="1.4" strokeLinecap="round" />
              <g data-bot style={{ transformBox: "fill-box", transformOrigin: "50% 0%" }}>
                <rect x="100" y="134" width="120" height="52" fill="var(--color-canvas)" stroke="var(--color-fg)" strokeWidth="1.4" />
                <g data-bot-lines stroke="var(--color-mute)" strokeWidth="1.4" strokeLinecap="round">
                  <path d="M112 150h88M112 162h54" />
                </g>
              </g>
            </g>
            <g data-env opacity="0">
              <path d="M88 110L160 160L232 110V200H88Z" fill="var(--color-canvas)" stroke="var(--color-fg)" strokeWidth="1.4" strokeLinejoin="round" />
              <path data-flap d="M88 110L160 160L232 110Z" fill="var(--color-surface)" stroke="var(--color-fg)" strokeWidth="1.4" strokeLinejoin="round" style={{ transformBox: "fill-box", transformOrigin: "50% 0%", transform: "scaleY(-1)" }} />
              <circle data-seal cx="160" cy="158" r="7" fill="var(--color-accent)" style={{ transformBox: "fill-box", transformOrigin: "50% 50%", transform: "scale(0)" }} />
            </g>
          </g>
        </svg>
      )}

      <AnimatePresence>
        {done && (
          <motion.div
            initial={still ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease }}
          >
            <p className="label text-subtle">Sent · Reference {reference}</p>
            <h2 ref={heading} tabIndex={-1} className="mt-4 text-h2 focus:outline-none [&_em]:serif-accent">
              Thank you{name ? `, ${name}` : ""}. <em>It&rsquo;s on its way.</em>
            </h2>
            <p className="mt-5 max-w-md text-lead text-mute">
              Your message has reached our team. We&rsquo;ll reach out to you very soon.
            </p>
            <button type="button" onClick={onReset} className="link-line mt-10 text-[0.95rem]">
              Send another message
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
