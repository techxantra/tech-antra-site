"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { nav, site } from "@/content/site";
import { capabilities } from "@/content/capabilities";
import { Wordmark } from "@/components/ui/Wordmark";
import { Fact } from "@/components/ui/primitives";
import { WhatsAppLink } from "@/components/ui/ProtectedPhone";
import { cn } from "@/lib/utils";
import { getLenis } from "@/lib/smooth";
import { capabilityHref } from "@/lib/routes";

const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  // True while the header sits over a dark band, so it inverts with the page.
  const [onDark, setOnDark] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  // Slides away while reading downwards; returns on any upward scroll or focus.
  const [hidden, setHidden] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  // Close the menu on navigation (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const focusInside = headerRef.current?.contains(document.activeElement);
      if (Math.abs(y - lastY) > 6) {
        setHidden(y > lastY && y > 320 && !focusInside);
        lastY = y;
      }
      checkTheme();
    };
    const checkTheme = () => {
      const under = document
        .elementsFromPoint(window.innerWidth / 2, 36)
        .find((el) => !el.closest("header"));
      setOnDark(Boolean(under?.closest('[data-theme="dark"]')));
    };
    // Re-check after each navigation. The page transition keeps the outgoing page on
    // screen for a moment, so one check on the next frame can still see the old page:
    // look again until the transition has finished.
    const raf = requestAnimationFrame(onScroll);
    const timers = [120, 320, 600, 1000].map((ms) => window.setTimeout(checkTheme, ms));
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", checkTheme);
    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", checkTheme);
    };
  }, [pathname]);

  // While the menu is open: lock scroll, make the page behind it inert, move
  // focus into the menu and keep it there; Escape closes and returns focus.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    const behind = [document.querySelector("main"), document.querySelector("footer")].filter(Boolean) as HTMLElement[];
    document.documentElement.style.overflow = "hidden";
    lenis?.stop();
    behind.forEach((el) => (el.inert = true));
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    requestAnimationFrame(() => first?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      // Cycle through the toggle and the menu's links.
      const items = [toggleRef.current, ...(menuRef.current?.querySelectorAll<HTMLElement>("a, button") ?? [])].filter(
        Boolean,
      ) as HTMLElement[];
      const i = items.indexOf(document.activeElement as HTMLElement);
      if (e.shiftKey && i <= 0) {
        e.preventDefault();
        items[items.length - 1].focus();
      } else if (!e.shiftKey && i === items.length - 1) {
        e.preventDefault();
        items[0].focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      behind.forEach((el) => (el.inert = false));
    };
  }, [open]);

  const active = nav.find((n) => pathname.startsWith(n.href))?.href ?? null;
  const indicator = hovered ?? active;

  return (
    <>
      <header
        ref={headerRef}
        style={{ viewTransitionName: "site-header" }}
        data-theme={onDark && !open ? "dark" : undefined}
        onFocusCapture={() => setHidden(false)}
        className={cn(
          "gutter fixed inset-x-0 top-0 z-50 flex h-[4.5rem] items-center justify-between gap-6 border-b text-fg transition-[background-color,border-color,color,translate] duration-500 ease-(--ease-expo)",
          scrolled && !open ? "border-rule bg-canvas/85 backdrop-blur-md" : "border-transparent",
          hidden && !open && "-translate-y-full",
        )}
      >
        <Link href="/" className="text-[1.1rem]">
          <Wordmark />
          <span className="sr-only"> home</span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center lg:flex" onPointerLeave={() => setHovered(null)}>
          <ul className="flex items-center">
            {nav.map((item) => (
              <li key={item.href} className="relative">
                <Link
                  href={item.href}
                  aria-current={active === item.href ? "page" : undefined}
                  onPointerEnter={() => setHovered(item.href)}
                  onFocus={() => setHovered(item.href)}
                  onBlur={() => setHovered(null)}
                  className={cn(
                    "block px-4 py-2.5 text-[0.95rem] tracking-[-0.01em] transition-colors duration-300",
                    indicator === item.href ? "text-fg" : "text-mute",
                  )}
                >
                  {item.label}
                </Link>
                {indicator === item.href && (
                  <motion.span
                    layoutId="nav-indicator"
                    aria-hidden="true"
                    transition={{ type: "spring", stiffness: 420, damping: 36 }}
                    className="absolute bottom-0.5 left-1/2 size-1 -translate-x-1/2 rounded-full bg-accent"
                  />
                )}
              </li>
            ))}
          </ul>
          <Link
            href="/contact"
            className="group ml-6 inline-flex items-center gap-2 rounded-full border border-fg bg-fg px-5 py-2.5 text-[0.95rem] tracking-[-0.01em] text-canvas transition-colors duration-300 hover:bg-transparent hover:text-fg"
          >
            Get a quote
            <ArrowUpRight className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="flex min-h-11 items-center gap-3 py-2 text-[0.95rem] lg:hidden"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
          <span className="relative block h-2.5 w-6" aria-hidden="true">
            <span className={cn("absolute left-0 h-px w-full bg-current transition-transform duration-300", open ? "top-1/2 rotate-45" : "top-0")} />
            <span className={cn("absolute left-0 h-px w-full bg-current transition-transform duration-300", open ? "top-1/2 -rotate-45" : "bottom-0")} />
          </span>
        </button>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="site-menu"
            data-lenis-prevent
            className="fixed inset-0 z-40 overflow-y-auto bg-canvas text-fg lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.6, ease }}
          >
            <div className="gutter flex min-h-full flex-col pt-24 pb-10">
              <nav aria-label="Menu">
                <ul>
                  {[{ href: "/", label: "Home" }, ...nav, { href: "/contact", label: "Contact" }].map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease }}
                      className="border-b border-rule"
                    >
                      <Link
                        href={item.href}
                        className="flex items-baseline justify-between py-4 font-display text-[clamp(2.5rem,11vw,4.25rem)] leading-none tracking-[-0.04em]"
                      >
                        {item.label}
                        <span className="label text-subtle">0{i + 1}</span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="mt-10 grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="label mb-3 text-subtle">Services</p>
                  <ul className="space-y-1.5">
                    {capabilities.map((c) => (
                      <li key={c.id}>
                        <Link href={capabilityHref(c.id)} className="text-mute hover:text-fg">
                          <span className="label mr-1 text-subtle">{c.number}</span> {c.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="space-y-1.5 text-mute">
                  <p className="label mb-3 text-subtle">Direct</p>
                  <p>
                    <WhatsAppLink>WhatsApp</WhatsAppLink>
                  </p>
                  <p>
                    <Fact value={site.contact.email} href={site.contact.emailHref} />
                  </p>
                  <p>
                    {site.location.city}, {site.location.state}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
