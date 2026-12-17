"use client";

import { Pause, Play } from "lucide-react";
import { setMotionPaused, useMotionPaused, useSystemReducedMotion } from "@/lib/motion";
import { cn } from "@/lib/utils";

/**
 * Pauses and resumes all ambient motion on the site: the hero film, tickers
 * and rotating words. Hidden when the system already asks for reduced motion.
 */
export function MotionToggle({ className }: { className?: string }) {
  const paused = useMotionPaused();
  const systemReduced = useSystemReducedMotion();
  if (systemReduced) return null;

  return (
    <button
      type="button"
      onClick={() => setMotionPaused(!paused)}
      className={cn(
        "inline-flex min-h-6 items-center gap-2 text-[0.85rem] text-mute transition-colors hover:text-fg",
        className,
      )}
    >
      {paused ? <Play className="size-3.5" aria-hidden="true" /> : <Pause className="size-3.5" aria-hidden="true" />}
      {paused ? "Play motion" : "Pause motion"}
    </button>
  );
}
