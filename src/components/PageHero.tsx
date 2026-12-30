import Image from "next/image";
import Link from "next/link";

import { PAGE_HERO_DEFAULTS } from "@/content/pageHero";

export interface PageHeroProps {
  eyebrow?: string;
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  imageMode?: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  breadcrumbs?: { label: string; href?: string }[];
  primaryCta?: { label: string; href: string };
  secondaryCta?: { label: string; href: string };
}

export function PageHero({
  title,
  description,
  image = PAGE_HERO_DEFAULTS.defaultImage,
  imageAlt = "",
  imageMode = "cover",
  useEnhancedFilter = false,
  primaryCta,
  secondaryCta,
}: PageHeroProps) {
  const isLight = imageMode === "contain-light";

  return (
    <section className="grid w-full grid-cols-1 border-b border-border lg:min-h-[calc(100vh-86px)] lg:grid-cols-2">
      {/* Left half: Full-bleed crisp photo */}
      <div
        className={`relative min-h-[340px] w-full overflow-hidden sm:min-h-[420px] lg:h-full lg:min-h-[calc(100vh-86px)] ${isLight ? "bg-white" : "bg-[#101827]"
          }`}
      >
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          aria-hidden={imageAlt === ""}
          className={
            isLight
              ? "object-contain p-8"
              : useEnhancedFilter
                ? "hardware-photo-card object-cover object-center"
                : "object-cover object-center"
          }
        />
      </div>

      {/* Right half: Heading + description only */}
      <div className="relative flex flex-col justify-center overflow-hidden bg-navy px-6 py-14 text-white sm:px-10 sm:py-16 lg:px-14 lg:py-20 xl:px-20">
        {/* Subtle architectural grid echoing the homepage hero */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-20"
          aria-hidden="true"
        >
          <defs>
            <pattern
              id="page-hero-grid"
              width="140"
              height="120"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 140 0 L 0 0 0 120"
                fill="none"
                stroke="rgba(255,255,255,0.22)"
                strokeWidth="1"
              />
              <rect
                x="-2"
                y="-2"
                width="4"
                height="4"
                fill="rgba(255,255,255,0.5)"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#page-hero-grid)" />
        </svg>

        <div className="relative z-10 max-w-xl lg:ml-0 lg:mr-auto lg:w-full">
          <h1 className="text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl xl:text-[58px]">
            {title}
          </h1>
          <p className="mt-5 max-w-lg text-[15px] leading-[1.68] text-white/80 sm:text-[17px]">
            {description}
          </p>

          {(primaryCta || secondaryCta) && (
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              {primaryCta && (
                <Link
                  href={primaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  {primaryCta.label}
                </Link>
              )}
              {secondaryCta && (
                <Link
                  href={secondaryCta.href}
                  className="inline-flex h-11 items-center justify-center rounded-[4px] border border-white/30 bg-white/5 px-6 text-sm font-semibold text-white transition-colors hover:bg-white/15"
                >
                  {secondaryCta.label}
                </Link>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
