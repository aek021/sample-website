"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface StrengthSlide {
  shortTitle: string;
  title: string;
  description: string;
  image: string;
  useEnhancedFilter?: boolean;
  metric?: string;
}

const STRENGTHS: StrengthSlide[] = [
  {
    shortTitle: "Custom Software",
    title: "Custom Software",
    description:
      "Custom software to fulfill each client’s unique need—tailored dashboards, alerts, and reporting built around your transport business.",
    image: "/images/digitalized.jpg",
  },
  {
    shortTitle: "99.8% Hardware",
    title: "99.8% Hardware Quality",
    metric: "99.8%",
    description:
      "99.8% build quality of our hardware. European-manufactured tracking devices engineered for demanding commercial fleet duty.",
    image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
  },
  {
    shortTitle: "99.9% Uptime",
    title: "99.9% Server Uptime",
    metric: "99.9%",
    description:
      "Always-on infrastructure so your vehicles, routes, and high-value assets stay visible whenever you need them.",
    image: "/images/images.jpg",
  },
  {
    shortTitle: "Track Record",
    title: "A Proven Track Record",
    description:
      "Trusted by fleet managers and transport operators to maximize profit and keep every vehicle under control.",
    image: "/images/record.jpg",
  },
  {
    shortTitle: "Lifetime Support",
    title: "Life-time Product Support",
    description:
      "Long-term assistance from dedicated technical specialists across installation, configuration, and daily operations.",
    image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
  },
  {
    shortTitle: "Satisfaction",
    title: "Satisfaction Guaranteed",
    description : "",
    image: "/images/customer satisfaction.jpg",
  },
];

const VISIBLE_DESKTOP = 4;

export function WhyChooseUsSection() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [startIndex, setStartIndex] = useState(0);

  const maxStart = STRENGTHS.length - VISIBLE_DESKTOP;
  const visibleItems = STRENGTHS.slice(startIndex, startIndex + VISIBLE_DESKTOP);
  const activeSlide = STRENGTHS[activeIndex];

  const handlePrev = () => {
    const nextActive = activeIndex === 0 ? STRENGTHS.length - 1 : activeIndex - 1;
    setActiveIndex(nextActive);
    if (nextActive < startIndex) {
      setStartIndex(nextActive);
    } else if (nextActive >= startIndex + VISIBLE_DESKTOP) {
      setStartIndex(Math.min(maxStart, nextActive - VISIBLE_DESKTOP + 1));
    }
  };

  const handleNext = () => {
    const nextActive = activeIndex === STRENGTHS.length - 1 ? 0 : activeIndex + 1;
    setActiveIndex(nextActive);
    if (nextActive < startIndex) {
      setStartIndex(nextActive);
    } else if (nextActive >= startIndex + VISIBLE_DESKTOP) {
      setStartIndex(Math.min(maxStart, nextActive - VISIBLE_DESKTOP + 1));
    }
  };

  return (
    <section
      id="why-choose-us"
      className="relative isolate w-full overflow-hidden bg-[#06132b] text-white scroll-mt-20"
    >
      {/* Dynamic full-bleed background photo echoing the reference showcase */}
      <Image
        key={`${activeSlide.image}-${activeIndex}`}
        src={activeSlide.image}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className={`pointer-events-none object-cover object-center transition-opacity duration-500 ${
          activeSlide.useEnhancedFilter
            ? "hardware-photo opacity-80"
            : "brightness-[0.55] contrast-[1.08]"
        }`}
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#06132b]/75 via-[#06132b]/50 to-[#06132b]/88"
        aria-hidden="true"
      />

      {/* Big editorial section heading positioned like "Industries" in the reference */}
      <div className="pointer-events-none absolute top-7 right-6 left-6 z-20 mx-auto max-w-[1440px] lg:top-8 lg:right-12 lg:left-12">
        <h2 className="text-4xl font-bold leading-none tracking-[-0.03em] text-white sm:text-6xl lg:text-[72px]">
          Why Choose Us?
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-[15px]">
          
        </p>
      </div>

      {/* Left / Right edge navigation arrows matching the reference */}
      <button
        type="button"
        onClick={handlePrev}
        aria-label="Previous strength"
        className="absolute top-1/2 left-3 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white lg:left-5"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M19 12H5M11 6l-6 6 6 6"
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
        aria-label="Next strength"
        className="absolute top-1/2 right-3 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-white/85 transition-colors hover:bg-white/15 hover:text-white lg:right-5"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M5 12h14M13 6l6 6-6 6"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {/* Desktop 4-column full-height interactive vertical dividers */}
      <div className="relative z-10 hidden min-h-[620px] grid-cols-4 lg:grid xl:min-h-[660px]">
        {visibleItems.map((item, visibleIdx) => {
          const globalIdx = startIndex + visibleIdx;
          const isActive = activeIndex === globalIdx;
          const isLast = visibleIdx === visibleItems.length - 1;

          return (
            <div
              key={item.title}
              onMouseEnter={() => setActiveIndex(globalIdx)}
              onClick={() => setActiveIndex(globalIdx)}
              onFocus={() => setActiveIndex(globalIdx)}
              tabIndex={0}
              role="button"
              aria-pressed={isActive}
              className={`group flex h-full cursor-pointer flex-col justify-end px-10 pb-10 pt-44 outline-none transition-colors duration-300 xl:px-12 ${
                !isLast ? "border-r border-white/35" : ""
              } ${isActive ? "bg-[#06132b]/35" : "hover:bg-white/[0.04]"}`}
            >
              {isActive ? (
                <div className="transition-all duration-300">
                  <div className="h-[2px] w-full bg-white/90" aria-hidden="true" />
                  {item.metric && (
                    <span className="mt-4 inline-block font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6aa3ff]">
                      {item.metric} Verified Standard
                    </span>
                  )}
                  <h3 className="mt-4 text-2xl font-bold leading-tight tracking-[-0.02em] text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-[15px] leading-[1.6] text-white/90">
                    {item.description}
                  </p>
                  <Link
                    href="/contact#contact"
                    className="mt-7 inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    Know more
                  </Link>
                </div>
              ) : (
                <div className="pt-4 transition-all duration-300">
                  <h3 className="text-xl font-bold tracking-tight text-white/90 transition-colors group-hover:text-white">
                    {item.shortTitle}
                  </h3>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Tablet / Mobile responsive layout */}
      <div className="relative z-10 px-6 pt-40 pb-14 sm:pt-44 lg:hidden">
        <div className="grid grid-cols-1 divide-y divide-white/25 border-y border-white/25 sm:grid-cols-2 sm:divide-y-0">
          {STRENGTHS.map((item, idx) => {
            const isActive = activeIndex === idx;
            return (
              <div
                key={item.title}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setActiveIndex(idx);
                }}
                className={`cursor-pointer p-5 transition-colors sm:border-b sm:border-white/20 ${
                  isActive ? "bg-[#06132b]/65" : "hover:bg-white/5"
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  {item.metric && (
                    <span className="font-mono text-xs font-semibold text-[#6aa3ff]">
                      {item.metric}
                    </span>
                  )}
                </div>
                {isActive && (
                  <div className="mt-3">
                    <div className="mb-3 h-[2px] w-16 bg-white/85" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-white/85">
                      {item.description}
                    </p>
                    <Link
                      href="/contact#contact"
                      className="mt-5 inline-flex h-10 items-center justify-center rounded-[4px] bg-brand px-5 text-sm font-semibold text-white hover:bg-brand-hover"
                    >
                      Know more
                    </Link>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Subtle slide position counter on desktop */}
      <div className="pointer-events-none absolute right-10 bottom-4 z-20 hidden items-center gap-1.5 lg:flex">
        {STRENGTHS.map((item, idx) => (
          <span
            key={item.title}
            className={`h-1 rounded-full transition-all ${
              idx === activeIndex ? "w-6 bg-brand" : "w-2 bg-white/35"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
