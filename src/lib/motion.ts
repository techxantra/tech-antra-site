"use client";

import { useSyncExternalStore } from "react";
import { MOTION_KEY as KEY } from "@/lib/motion-init";

/**
 * Site-wide "pause motion" preference (WCAG 2.2.2 Pause, Stop, Hide).
 * Stored on <html data-motion="paused"> so CSS loops stop too, persisted in
 * localStorage, and applied before first paint by a script in the layout.
 */
const EVENT = "tx-motionchange";
const REDUCE = "(prefers-reduced-motion: reduce)";

function read() {
  return document.documentElement.dataset.motion === "paused" || window.matchMedia(REDUCE).matches;
}

function subscribe(cb: () => void) {
  const mql = window.matchMedia(REDUCE);
  window.addEventListener(EVENT, cb);
  mql.addEventListener("change", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    mql.removeEventListener("change", cb);
  };
}

export function setMotionPaused(paused: boolean) {
  const root = document.documentElement;
  if (paused) root.dataset.motion = "paused";
  else delete root.dataset.motion;
  try {
    if (paused) localStorage.setItem(KEY, "paused");
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: the preference lasts for this visit only */
  }
  window.dispatchEvent(new Event(EVENT));
}

/** True when the visitor paused motion here, or asks for reduced motion system-wide. */
export function useMotionPaused() {
  return useSyncExternalStore(subscribe, read, () => false);
}

/** True only when the operating system asks for reduced motion (the site toggle can't override it). */
export function useSystemReducedMotion() {
  return useSyncExternalStore(
    (cb) => {
      const mql = window.matchMedia(REDUCE);
      mql.addEventListener("change", cb);
      return () => mql.removeEventListener("change", cb);
    },
    () => window.matchMedia(REDUCE).matches,
    () => false,
  );
}
