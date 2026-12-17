"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { gsap, MQ, useGSAP } from "@/lib/gsap";
import { useMotionPaused } from "@/lib/motion";
import { MotionToggle } from "@/components/ui/MotionToggle";
import { LocalClock } from "@/components/ui/LocalClock";
import { Magnetic } from "@/components/ui/Magnetic";
import { HeroVideo } from "@/components/home/HeroVideo";

/** Sector names that cycle through the headline's last line. */
const sectors = industries.map((i) => i.short.split(" & ")[0].toLowerCase());
/** The full sentence, for screen readers: "government, education, … and hospitality." */
const sectorList = `${sectors.slice(0, -1).join(", ")} and ${sectors.at(-1)}`;

/**
 * Opening: type over a slow, looping particle film. The headline rises line by line;
 * its last word, set in italic serif, cycles through the sectors we serve.
 * On a mouse, a soft light follows the pointer through the particles and the
 * film drifts gently against it. The type itself never moves.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const paused = useMotionPaused();
  const [word, setWord] = useState(0);

  // The sector word cycles until motion is paused (WCAG 2.2.2).
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setWord((w) => (w + 1) % sectors.length), 2400);
    return () => clearInterval(id);
  }, [paused]);

  // Pointer light + parallax (fine pointers only; off when motion is paused or reduced).
  useEffect(() => {
    const el = root.current;
    if (!el || paused || !window.matchMedia(MQ.finePointer).matches) return;
    const light = el.querySelector<HTMLElement>("[data-hero-light]")!;
    const film = el.querySelector<HTMLElement>("[data-hero-film]")!;
    gsap.set(film, { scale: 1.06 });
    const lx = gsap.quickTo(light, "x", { duration: 0.9, ease: "power3" });
    const ly = gsap.quickTo(light, "y", { duration: 0.9, ease: "power3" });
    const fx = gsap.quickTo(film, "x", { duration: 1.6, ease: "power3" });
    const fy = gsap.quickTo(film, "y", { duration: 1.6, ease: "power3" });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      lx(e.clientX - r.left);
      ly(e.clientY - r.top);
      fx(px * -26);
      fy(py * -18);
    };
    const enter = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      gsap.set(light, { x: e.clientX - r.left, y: e.clientY - r.top });
      gsap.to(light, { autoAlpha: 1, duration: 0.6 });
    };
    const leave = () => {
      gsap.to(light, { autoAlpha: 0, duration: 0.8 });
      fx(0);
      fy(0);
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerenter", enter);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerenter", enter);
      el.removeEventListener("pointerleave", leave);
      gsap.set(film, { x: 0, y: 0 });
      gsap.set(light, { autoAlpha: 0 });
    };
  }, [paused]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.motion, () => {
        gsap
          .timeline({ delay: 0.1 })
          .from("[data-hero-line]", { yPercent: 110, duration: 1.4, stagger: 0.1 })
          .from("[data-hero-meta]", { autoAlpha: 0, y: 14, stagger: 0.06, duration: 1 }, 0.55)
          .from("[data-hero-rule]", { scaleX: 0, transformOrigin: "left", duration: 1.6, ease: "expo.inOut" }, 0.3);
      });
      return () => mm.revert();
    },
    { scope: root },
  );


  return (
    <section
      ref={root}
      aria-labelledby="hero-title"
      data-theme="dark"
      className="relative isolate flex min-h-[calc(100svh-4rem-env(safe-area-inset-bottom))] flex-col overflow-hidden pt-[4.5rem] text-fg lg:min-h-svh"
      style={{
        // Tones tuned for type over the blue film (AA for body copy and labels).
        ["--color-mute" as string]: "rgb(255 255 255 / 0.84)",
        ["--color-subtle" as string]: "rgb(255 255 255 / 0.72)",
        ["--color-rule" as string]: "rgb(255 255 255 / 0.22)",
        ["--color-accent" as string]: "#7fe3ff",
      }}
    >
      <HeroVideo src="/media/hero-particles.mp4" poster="/media/hero-poster.jpg" />
      {/* Pointer light: brightens the particles under the cursor. */}
      <div
        data-hero-light
        aria-hidden="true"
        className="pointer-events-none invisible absolute top-0 left-0 -z-10 size-[44rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 mix-blend-screen"
        style={{
          background:
            "radial-gradient(circle, rgb(127 227 255 / 0.34) 0%, rgb(60 140 255 / 0.15) 32%, transparent 66%)",
        }}
      />

      {/* Meta row */}
      <div className="gutter flex items-start justify-between gap-6 pt-6 lg:pt-8">
        <p data-hero-meta className="label max-w-[18rem] text-subtle">
          {site.positioning}
        </p>
        <p data-hero-meta className="label hidden text-right text-subtle sm:block">
          {site.location.city}, {site.location.state}
          <br />
          <LocalClock />
        </p>
      </div>

      {/* Headline */}
      <div className="gutter mt-auto pt-10">
        <h1
          id="hero-title"
          className="font-display text-[clamp(3.1rem,min(8.6vw,13.5svh),10rem)] leading-[0.94] tracking-[-0.045em]"
        >
          {/* Each line is a clip for the rise-in. At this tight leading the tails of g, p, y
              hang ~0.1em below the box, so the clip reaches 0.16em lower and the negative
              margin gives that back: line spacing is unchanged, and no tail is cut off. */}
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
            <span data-hero-line className="block">
              We engineer
            </span>
          </span>
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.16em]">
            <span data-hero-line className="block">
              what&rsquo;s next <span className="text-subtle">for</span>
            </span>
          </span>
          {/* Negative margin + padding: room for the italic g's tail, which swings left of the text box. */}
          <span className="-ml-[0.14em] block overflow-hidden pl-[0.14em]">
            <span data-hero-line className="flex items-baseline">
              <span className="relative -ml-[0.14em] inline-grid overflow-hidden pl-[0.14em] align-baseline">
                {/* The longest word reserves the width; the visible one slides in on top. */}
                <span className="sr-only">{sectorList}.</span>
                {sectors.map((s, i) => (
                  <span
                    key={s}
                    aria-hidden="true"
                    className="serif-accent col-start-1 row-start-1 pr-[0.06em] pb-[0.24em] transition-[transform,opacity] duration-[900ms] ease-(--ease-expo)"
                    style={{
                      transform: `translateY(${i === word ? 0 : i === (word - 1 + sectors.length) % sectors.length ? -100 : 100}%)`,
                      opacity: i === word ? 1 : 0,
                    }}
                  >
                    {s}
                    <span className="font-sans not-italic text-accent">.</span>
                  </span>
                ))}
              </span>
            </span>
          </span>
        </h1>
      </div>

      {/* Standfirst + actions */}
      <div className="gutter mt-8 lg:mt-10">
        <div data-hero-rule className="h-px bg-rule" />
        <div className="grid gap-8 py-7 md:grid-cols-12 md:items-end lg:py-8">
          <div data-hero-meta className="max-w-xl md:col-span-7 lg:col-span-6">
            <p className="text-lead text-mute">
              From software and AI to product design, hardware, networks and complete workplace solutions, we bring
              technology together to build integrated, scalable systems.
            </p>
            <p className="mt-3 text-[0.95rem] text-subtle">Based in Northeast India. Delivering across India.</p>
          </div>
          <div data-hero-meta className="flex flex-wrap items-center gap-x-8 gap-y-4 md:col-span-5 md:justify-end lg:col-span-6">
            <MotionToggle />
            <a href="#intro" className="group hidden items-center gap-2 text-[0.95rem] text-mute hover:text-fg sm:flex">
              <ArrowDown className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" aria-hidden="true" />
              Discover more
            </a>
            <Magnetic strength={0.3}>
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3.5 text-[0.95rem] text-canvas transition-colors duration-300 hover:bg-accent-fill hover:text-white"
              >
                Start a project
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </Magnetic>
          </div>
        </div>
      </div>

    </section>
  );
}
