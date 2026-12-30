import Image from "next/image";
import Link from "next/link";

import { HERO_CONTENT } from "@/content/hero";

export function HeroCarousel() {
  return (
    <section
      id={HERO_CONTENT.id}
      className="relative isolate flex min-h-[540px] w-full items-center overflow-hidden bg-[#1a1f26] sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Crisp full-bleed background photo */}
      <Image
        src={HERO_CONTENT.image}
        alt={HERO_CONTENT.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover object-center brightness-[0.65] contrast-[1.06]"
      />

      {/* Charcoal-to-subtle-red gradient overlay */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#181c22]/94 via-[#20252d]/76 to-[#20252d]/32"
        aria-hidden="true"
      />

      {/* Subtle Telemko red depth glow */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_76%_28%,rgba(227,27,35,0.22),transparent_36%),radial-gradient(circle_at_84%_65%,rgba(255,82,88,0.12),transparent_30%)]"
        aria-hidden="true"
      />

      {/* Architectural grid overlay */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
        aria-hidden="true"
      >
        <defs>
          <pattern
            id="hero-arch-grid"
            width="180"
            height="148"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 180 0 L 0 0 0 148"
              fill="none"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1"
            />
            <rect
              x="-2.5"
              y="-2.5"
              width="5"
              height="5"
              fill="rgba(255,255,255,0.5)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-arch-grid)" />
      </svg>

      {/* Fixed headline & description */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 py-20 lg:px-10">
        <div className="max-w-[740px]">
          <h1 className="text-4xl font-bold leading-[1.1] tracking-[-0.025em] text-white sm:text-5xl lg:text-[60px]">
            {HERO_CONTENT.heading}
          </h1>

          <p className="mt-6 max-w-[620px] text-lg leading-[1.6] text-white/88 sm:text-[22px]">
            {HERO_CONTENT.description}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href={HERO_CONTENT.primaryCta.href}
              className="inline-flex h-12 items-center justify-center rounded-[4px] bg-brand px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {HERO_CONTENT.primaryCta.label}
            </Link>
            <Link
              href={HERO_CONTENT.secondaryCta.href}
              className="inline-flex h-12 items-center justify-center rounded-[4px] border border-white/35 bg-white/10 px-8 text-[15px] font-semibold text-white backdrop-blur-xs transition-colors hover:border-brand-hover hover:bg-brand-hover/20"
            >
              {HERO_CONTENT.secondaryCta.label}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
