"use client";

import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { Check } from "lucide-react";
import { offerCategories, offers, type OfferCategoryId } from "@/content/offers";
import { PillLink } from "@/components/ui/Section";
import { cn } from "@/lib/utils";
import { capabilityHref } from "@/lib/routes";

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Everything a visitor can order directly, filterable by category. Each card
 * leads to the enquiry form with the service preselected and its options ticked.
 */
export function OfferCatalogue() {
  const [filter, setFilter] = useState<OfferCategoryId | "all">("all");
  const shown = filter === "all" ? offers : offers.filter((o) => o.category === filter);
  const label = (id: OfferCategoryId) => offerCategories.find((c) => c.id === id)!.label;

  const chips: { id: OfferCategoryId | "all"; label: string; count: number }[] = [
    { id: "all", label: "All services", count: offers.length },
    ...offerCategories.map((c) => ({ id: c.id, label: c.label, count: offers.filter((o) => o.category === c.id).length })),
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="gutter">
        {/* Phones: one swipeable row of filters, edge to edge. Larger screens: wrapped chips. */}
        <div
          role="group"
          aria-label="Filter services by category"
          className="no-scrollbar relative -mx-[clamp(1.25rem,4vw,4rem)] flex gap-2 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] md:mx-0 md:flex-wrap md:overflow-visible md:px-0"
        >
          {chips.map((c) => (
            <button
              key={c.id}
              type="button"
              aria-pressed={filter === c.id}
              onClick={() => setFilter(c.id)}
              className={cn(
                "min-h-11 shrink-0 rounded-full border px-4 py-2 text-sm whitespace-nowrap transition-colors duration-300",
                filter === c.id ? "border-fg bg-fg text-canvas" : "border-fg/50 hover:border-fg",
              )}
            >
              {c.label} <span className={filter === c.id ? "opacity-70" : "text-subtle"}>{c.count}</span>
            </button>
          ))}
        </div>
        <p className="sr-only" aria-live="polite">
          Showing {shown.length} {shown.length === 1 ? "service" : "services"}
        </p>

        <p className="mt-6 text-sm text-mute md:hidden" aria-hidden="true">
          Swipe to see all {shown.length} &rarr;
        </p>
        {/* Phones: a swipeable row of cards that snap into place. Larger screens: a grid.
            "relative" keeps the cards' screen-reader-only text inside the row; without it
            that text is placed against the page and widens it far past the screen. */}
        <ul className="no-scrollbar relative -mx-[clamp(1.25rem,4vw,4rem)] mt-4 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,4vw,4rem)] gap-4 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)] pb-2 md:mx-0 md:mt-10 md:grid md:snap-none md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 xl:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((o) => (
              <motion.li
                key={o.id}
                className="w-[84%] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none"
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.5, ease }}
              >
                <article
                  id={`offer-${o.id}`}
                  aria-labelledby={`offer-${o.id}-title`}
                  className="flex h-full scroll-mt-28 flex-col border border-rule bg-canvas p-6 lg:p-8"
                >
                  <p className="label text-subtle">{label(o.category)}</p>
                  <h3 id={`offer-${o.id}-title`} className="mt-4 text-h3">
                    {o.title}
                  </h3>
                  <p className="mt-3 text-mute">{o.summary}</p>

                  <h4 className="sr-only">Included</h4>
                  <ul className="mt-6 space-y-2 text-sm">
                    {o.includes.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <Check className="mt-0.5 size-4 shrink-0 text-accent-fill" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-rule pt-5 text-sm">
                    <div>
                      <dt className="label text-subtle">Best for</dt>
                      <dd className="mt-1.5">{o.bestFor}</dd>
                    </div>
                    <div>
                      <dt className="label text-subtle">Quoted</dt>
                      <dd className="mt-1.5">{o.quoted}</dd>
                    </div>
                  </dl>

                  <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-8">
                    <PillLink href={`/contact?offer=${o.id}`}>
                      Request a quote<span className="sr-only">: {o.title}</span>
                    </PillLink>
                    <Link href={capabilityHref(o.capability)} className="link-line text-sm">
                      Details<span className="sr-only"> about {o.title}</span>
                    </Link>
                  </div>
                </article>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      </div>
    </MotionConfig>
  );
}
