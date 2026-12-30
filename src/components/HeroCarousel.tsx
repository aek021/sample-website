"use client";

import Image from "next/image";
import { useState } from "react";

interface HeroSlide {
  headline: string;
  subline: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  useEnhancedFilter?: boolean;
}

const SLIDES: HeroSlide[] = [
  {
    headline: "Best Quality GPS Trackers",
    subline:
      "Made in Europe. A reliable GPS/GLONASS/GSM asset monitoring solution uniting real-time location tracking, telemetry inputs, and fleet visibility in one durable platform.",
    ctaLabel: "Contact Us",
    ctaHref: "#products",
    image: "/demo parts.jpg",
    imageAlt: "Precision industrial vehicle parts and mechanical components",
  },
  {
    headline: "Precision Asset Monitoring for Every Fleet",
    subline:
      "Engineered for commercial vehicles, heavy machinery, and critical cargo with industrial 12/24V wiring compatibility and dependable GSM connectivity.",
    ctaLabel: "Contact Us",
    ctaHref: "#services",
    image: "/parts.jpg",
    imageAlt: "Studio display of automotive brakes, suspension, and fleet hardware parts",
  },
  {
    headline: "Built with Industrial Telemetry Inputs",
    subline:
      "Monitor ignition status, digital inputs, analog sensors, and peripheral connections directly from a compact European-engineered terminal.",
    ctaLabel: "Contact Us",
    ctaHref: "#specifications",
    image: "/images/ruptela-hero.jpg",
    imageAlt: "Close-up of the European-made Ruptela FM-Eco4 GPS tracker terminal",
    useEnhancedFilter: true,
  },
];

export function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const current = SLIDES[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[540px] w-full items-center overflow-hidden bg-[#0a1322] sm:min-h-[600px] lg:min-h-[640px]"
    >
      {/* Background image */}
      <Image
        key={current.image}
        src={current.image}
        alt={current.imageAlt}
        fill
        priority
        sizes="100vw"
        className={`object-cover object-center transition-opacity duration-500 ${
          current.useEnhancedFilter ? "hardware-photo" : "brightness-[0.68] contrast-[1.08]"
        }`}
      />

      {/* Atmospheric left-to-right dark gradient overlay inspired by reference 1 */}
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071120]/94 via-[#0a1527]/74 to-[#0a1527]/32"
        aria-hidden="true"
      />

      {/* Subtle warm/blue depth accents echoing reference 1 bokeh */}
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_74%_24%,rgba(0,82,236,0.22),transparent_32%),radial-gradient(circle_at_84%_58%,rgba(227,27,35,0.12),transparent_26%)]"
        aria-hidden="true"
      />

      {/* Signature architectural grid with square intersection nodes from reference 1 */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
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
              stroke="rgba(255,255,255,0.22)"
              strokeWidth="1"
            />
            <rect
              x="-2.5"
              y="-2.5"
              width="5"
              height="5"
              fill="rgba(255,255,255,0.55)"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#hero-arch-grid)" />
      </svg>

      {/* Left-aligned hero copy matching reference 1 proportions & typography */}
      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-6 py-20 lg:px-10">
        <div className="max-w-[700px]">
          <h1 className="text-4xl font-bold leading-[1.12] tracking-[-0.02em] text-white sm:text-5xl lg:text-[56px]">
            {current.headline}
          </h1>

          <p className="mt-6 max-w-[600px] text-base leading-[1.65] text-white/85 sm:text-[18px]">
            {current.subline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href={current.ctaHref}
              className="inline-flex h-12 items-center justify-center rounded-[4px] bg-brand px-7 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {current.ctaLabel}
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar: slide indicators on left + white square arrows on right */}
      <div className="absolute right-0 bottom-7 left-0 z-10 mx-auto flex max-w-[1360px] items-center justify-between px-6 lg:px-10">
        <div className="flex items-center gap-2" aria-label="Slide indicators">
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.headline}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                idx === index ? "w-8 bg-brand" : "w-3 bg-white/35 hover:bg-white/60"
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-white text-foreground shadow-sm transition-colors hover:bg-brand hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M10 3.5L5.5 8l4.5 4.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-[3px] bg-white text-foreground shadow-sm transition-colors hover:bg-brand hover:text-white"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path
                d="M6 3.5L10.5 8 6 12.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
