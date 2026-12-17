"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Boxes, Building2, House, LayoutGrid, Send } from "lucide-react";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Home", icon: House },
  { href: "/what-we-do", label: "Services", icon: LayoutGrid },
  { href: "/solutions", label: "Solutions", icon: Boxes },
  { href: "/industries", label: "Industries", icon: Building2 },
  { href: "/contact", label: "Contact", icon: Send },
];

/**
 * App-style tab bar for phones and small tablets: the main sections always one
 * tap away, sitting above the home indicator. It steps aside while someone is
 * typing, so it never covers a form field or rides up on the keyboard.
 */
export function MobileTabBar() {
  const path = usePathname();
  const [typing, setTyping] = useState(false);

  useEffect(() => {
    const isField = (t: EventTarget | null) =>
      t instanceof HTMLElement && t.matches("input:not([type=checkbox]):not([type=radio]), textarea, select");
    const on = (e: FocusEvent) => isField(e.target) && setTyping(true);
    const off = (e: FocusEvent) => isField(e.target) && setTyping(false);
    document.addEventListener("focusin", on);
    document.addEventListener("focusout", off);
    return () => {
      document.removeEventListener("focusin", on);
      document.removeEventListener("focusout", off);
    };
  }, []);

  return (
    <nav
      aria-label="Sections"
      className={cn(
        "fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-canvas/90 pb-[env(safe-area-inset-bottom)] text-fg backdrop-blur-xl transition-transform duration-300 lg:hidden",
        typing && "translate-y-full",
      )}
    >
      <ul className="mx-auto grid max-w-lg grid-cols-5">
        {tabs.map(({ href, label, icon: Icon }) => {
          const active = href === "/" ? path === "/" : path.startsWith(href);
          const primary = href === "/contact";
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-16 flex-col items-center justify-center gap-1 text-[0.7rem] tracking-wide transition-[color,scale] duration-200 active:scale-95",
                  active ? "text-fg" : "text-mute",
                )}
              >
                <span
                  className={cn(
                    "flex size-8 items-center justify-center rounded-full transition-colors duration-300",
                    primary ? "bg-fg text-canvas" : active && "bg-surface-2",
                  )}
                >
                  <Icon className="size-[1.15rem]" strokeWidth={active || primary ? 2 : 1.6} aria-hidden="true" />
                </span>
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
