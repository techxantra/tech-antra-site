import { ViewTransition, type ReactNode } from "react";

/**
 * Every page is wrapped in a ViewTransition: the outgoing page lifts and blurs
 * away, the incoming page is unveiled from below like a sheet fed through a
 * plotter. The header is anchored (see globals.css) as the fixed reference.
 */
export function PageShell({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page-in" exit="page-out" default="none">
      <div>{children}</div>
    </ViewTransition>
  );
}
