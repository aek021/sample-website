import Image from "next/image";
import Link from "next/link";

import { SPLIT_HIGHLIGHT_CONTENT } from "@/content/splitHighlight";

export function SplitHighlight() {
  return (
    <section
      id={SPLIT_HIGHLIGHT_CONTENT.id}
      className="grid w-full grid-cols-1 lg:grid-cols-2"
    >
      {/* Left: Crisp studio automotive parts photography matching reference 1 split layout */}
      <div className="relative min-h-[340px] overflow-hidden bg-[#1e2329] lg:min-h-[460px]">
        <Image
          src={SPLIT_HIGHLIGHT_CONTENT.image}
          alt={SPLIT_HIGHLIGHT_CONTENT.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-top brightness-[0.94] contrast-[1.03]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f242c]/82 via-[#1f242c]/18 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute right-6 bottom-6 left-6 flex flex-wrap items-center justify-between gap-3">
          <div className="rounded-[4px] border border-white/15 bg-navy/85 px-4 py-2.5 backdrop-blur-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              {SPLIT_HIGHLIGHT_CONTENT.featuredLabel}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              {SPLIT_HIGHLIGHT_CONTENT.featuredValue}
            </p>
          </div>
          <span className="rounded-[4px] bg-brand px-3 py-1.5 font-mono text-[11px] font-medium text-white">
            {SPLIT_HIGHLIGHT_CONTENT.badge}
          </span>
        </div>
      </div>

      {/* Right: Deep midnight navy content block matching bottom-right edge of reference 1 */}
      <div className="flex flex-col justify-center bg-navy px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
        <div className="max-w-lg">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#ff7a7f]">
            {SPLIT_HIGHLIGHT_CONTENT.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
            {SPLIT_HIGHLIGHT_CONTENT.heading}
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75">
            {SPLIT_HIGHLIGHT_CONTENT.description}
          </p>

          
          <div className="mt-8">
            <Link
              href={SPLIT_HIGHLIGHT_CONTENT.cta.href}
              className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {SPLIT_HIGHLIGHT_CONTENT.cta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
