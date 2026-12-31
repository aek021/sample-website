"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductCapability } from "@/content/products";

interface KeyFeaturesTabsProps {
  heading: string;
  subtitle: string;
  capabilities: ProductCapability[];
  id?: string;
}

export function KeyFeaturesTabs({
  heading,
  subtitle,
  capabilities,
  id = "key-features",
}: KeyFeaturesTabsProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (capabilities.length === 0) return null;

  const active = capabilities[activeIndex] ?? capabilities[0];
  const points =
    active.points && active.points.length > 0
      ? active.points
      : [active.description];

  return (
    <section
      id={id}
      className="scroll-mt-24 bg-background py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Centered heading & subtitle */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[42px]">
            {heading}
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-muted sm:text-base">
            {subtitle}
          </p>
        </div>

        {/* Centered segmented tab bar */}
        <div className="mt-10 flex justify-center">
          <div
            role="tablist"
            aria-label={heading}
            className="inline-flex max-w-full flex-wrap items-center justify-center gap-1 rounded-[10px] border border-border bg-background p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]"
          >
            {capabilities.map((cap, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={cap.title}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`cursor-pointer rounded-[6px] px-4 py-2.5 text-sm font-semibold whitespace-nowrap transition-colors sm:px-5 ${
                    isActive
                      ? "bg-brand text-white hover:bg-brand-hover"
                      : "text-foreground hover:bg-surface hover:text-brand"
                  }`}
                >
                  {cap.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Two-column feature preview */}
        <div
          role="tabpanel"
          className="mt-12 grid grid-cols-1 items-center gap-10 lg:mt-14 lg:grid-cols-[1.08fr_1fr] lg:gap-14"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-border bg-surface shadow-sm">
            <Image
              key={active.image + active.title}
              src={active.image}
              alt={active.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 52vw"
              className={
                active.useEnhancedFilter
                  ? "hardware-photo-card object-cover object-center"
                  : "object-cover object-center"
              }
            />
          </div>

          <div className="flex flex-col justify-center">
            <h3 className="text-2xl font-bold leading-snug tracking-[-0.02em] text-foreground sm:text-[30px]">
              {active.headline ?? active.title}
            </h3>

            <ul className="mt-6 space-y-4">
              {points.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3.5 text-[15.5px] leading-relaxed text-muted sm:text-base"
                >
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand"
                  >
                    <svg
                      width="13"
                      height="13"
                      viewBox="0 0 16 16"
                      fill="none"
                    >
                      <path
                        d="M3.5 8.5l3 3 6-6.5"
                        stroke="currentColor"
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
