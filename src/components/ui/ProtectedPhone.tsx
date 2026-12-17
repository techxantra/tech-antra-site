"use client";

import { useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { cn } from "@/lib/utils";

/**
 * The company number never appears as plain digits in the page's HTML or
 * source, so bots that harvest numbers from pages don't find it. It is put
 * together only when a person asks for it: "Show number" reveals a tap-to-call
 * link, and "WhatsApp" opens a chat directly.
 *
 * To change the number, run in a terminal:
 *   node -e "console.log([...'91XXXXXXXXXX'].map(c=>String.fromCharCode(c.charCodeAt(0)+17)).reverse().join(''))"
 * (91 + the 10-digit number) and paste the result below.
 */
const SCRAMBLED = "DBEFDDCAAHBJ";

const decode = () =>
  [...SCRAMBLED]
    .reverse()
    .map((c) => String.fromCharCode(c.charCodeAt(0) - 17))
    .join("");

/** "917002335413" → "+91 70023 35413" */
const pretty = (d: string) => `+${d.slice(0, 2)} ${d.slice(2, 7)} ${d.slice(7)}`;

const WHATSAPP_GREETING = `Hello ${site.name}, I'd like to ask about `;

/** Reveals the number as a tap-to-call link. */
export function PhoneReveal({ className }: { className?: string }) {
  const [digits, setDigits] = useState<string>();
  const link = useRef<HTMLAnchorElement>(null);

  if (digits)
    return (
      <a ref={link} href={`tel:+${digits}`} className={cn("link-draw tabular-nums", className)}>
        {pretty(digits)}
      </a>
    );

  return (
    <button
      type="button"
      onClick={() => {
        setDigits(decode());
        // Keep keyboard focus on the number that replaced the button.
        requestAnimationFrame(() => link.current?.focus());
      }}
      className={cn("link-line text-left", className)}
    >
      Show number
    </button>
  );
}

/** Opens a WhatsApp chat with a short greeting already typed. */
export function WhatsAppLink({ className, children = "Chat on WhatsApp" }: { className?: string; children?: string }) {
  return (
    <button
      type="button"
      onClick={() =>
        window.open(`https://wa.me/${decode()}?text=${encodeURIComponent(WHATSAPP_GREETING)}`, "_blank", "noopener")
      }
      className={cn("group inline-flex items-center gap-1.5 text-left", className)}
    >
      <span className="link-line">{children}</span>
      <ArrowUpRight
        className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span className="sr-only"> (opens WhatsApp in a new tab)</span>
    </button>
  );
}
