"use client";

import { useEffect } from "react";

/**
 * When the URL points at a collapsible item (e.g. /solutions#public-sector),
 * opens its <details> so the linked content is visible, then scrolls to it.
 */
export function OpenOnHash() {
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      const target = document.getElementById(id);
      const details = target?.matches("details") ? target : target?.querySelector("details");
      if (details instanceof HTMLDetailsElement && !details.open) {
        details.open = true;
        requestAnimationFrame(() => target?.scrollIntoView({ block: "start" }));
      }
    };
    open();
    window.addEventListener("hashchange", open);
    return () => window.removeEventListener("hashchange", open);
  }, []);
  return null;
}
