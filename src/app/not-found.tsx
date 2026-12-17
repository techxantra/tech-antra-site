import Link from "next/link";
import { capabilities } from "@/content/capabilities";
import { StackDrawing } from "@/components/stack/StackDrawing";
import { capabilityHref } from "@/lib/routes";

export default function NotFound() {
  return (
    <section className="relative min-h-svh overflow-hidden bg-canvas pt-32 pb-20 text-fg">
      <StackDrawing gap={3.4} className="pointer-events-none absolute top-1/2 right-[-10%] h-[120%] -translate-y-1/2 text-fg opacity-10" />
      <div className="gutter relative">
        <p className="label text-subtle">Error 404 · Page not found</p>
        <h1 className="mt-6 text-mega tracking-[-0.05em]">
          Off the
          <br />
          <span className="serif-accent">drawing</span>
          <span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-md text-lead text-mute">
          This page isn&rsquo;t part of the system. Head back to the start, or jump straight to a capability.
        </p>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/" className="rounded-full bg-fg px-6 py-3 text-[0.95rem] text-canvas hover:bg-accent-fill hover:text-white">
            Back to home
          </Link>
          {capabilities.map((c) => (
            <Link key={c.id} href={capabilityHref(c.id)} className="rounded-full border border-rule px-5 py-3 text-[0.95rem] hover:border-fg">
              {c.short}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
