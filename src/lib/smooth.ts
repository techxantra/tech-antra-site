import type Lenis from "lenis";

/** The active smooth-scroll instance, if any — so overlays can pause it. */
let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;
