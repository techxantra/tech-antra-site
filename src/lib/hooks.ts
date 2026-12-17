"use client";

import { useEffect, useState, type RefObject } from "react";

/** Mirrors an element's visibility into `data-play`, pausing CSS animations off screen. */
export function usePlayWhenVisible(ref: RefObject<Element | null>, rootMargin = "100px") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.setAttribute("data-play", "false");
    const io = new IntersectionObserver(
      ([entry]) => el.setAttribute("data-play", entry.isIntersecting ? "true" : "false"),
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, rootMargin]);
}

export function useMediaQuery(query: string, initial = false) {
  const [matches, setMatches] = useState(initial);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, [query]);
  return matches;
}

export const useReducedMotion = () => useMediaQuery("(prefers-reduced-motion: reduce)");
