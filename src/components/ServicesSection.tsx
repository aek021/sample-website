"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { SERVICES_DATA } from "@/data/services";
import { SERVICES_SECTION_CONTENT } from "@/content/servicesSection";

const SERVICE_ICONS = [
  (
    <svg key="quality" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="8" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2.1" />
      <rect x="27" y="27" width="13" height="13" rx="3" stroke="currentColor" strokeWidth="2.1" />
      <path
        d="M14.5 21v7.5a5 5 0 005 5H27"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  ),
  (
    <svg key="business" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M17 15l-9 9 9 9M31 15l9 9-9 9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  ),
  (
    <svg key="support" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <rect x="8" y="9" width="32" height="11" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
      <rect x="8" y="26" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
      <rect x="30" y="26" width="10" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
    </svg>
  ),
  (
    <svg key="install" width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path
        d="M10 21l24-8v22l-24-8v-6z"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
      <path
        d="M16 29l2.5 7.5a2 2 0 002.6 1.2l2.1-.8a2 2 0 001.1-2.5L22.2 29"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinejoin="round"
      />
    </svg>
  ),
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="services" className="bg-background py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {SERVICES_SECTION_CONTENT.services}</p>
            <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
              {SERVICES_SECTION_CONTENT.builtForFleetsThatDemand}</h2>
          </div>
          <Link
            href={SERVICES_SECTION_CONTENT.services2}
            className="text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            {SERVICES_SECTION_CONTENT.viewAllServices}</Link>
        </div>

        {/* 4-column cards with smooth bottom-to-top animated reveal */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {SERVICES_DATA.map((service, idx) => {
            const isActive = activeIndex === idx;

            return (
              <article
                key={service.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
                onClick={() =>
                  setActiveIndex((prev) => (prev === idx ? null : idx))
                }
                onFocus={() => setActiveIndex(idx)}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) {
                    setActiveIndex(null);
                  }
                }}
                tabIndex={0}
                className="group relative flex min-h-[440px] cursor-pointer flex-col justify-between overflow-hidden rounded-[10px] border border-border bg-white outline-none transition-shadow duration-300 hover:shadow-[0_24px_55px_-22px_rgba(31,36,44,0.38)] lg:min-h-[470px]"
              >
                {/* Resting vertical grey bar */}
                <span
                  className={`absolute top-0 bottom-0 left-0 z-10 w-[4px] bg-border-strong transition-opacity duration-300 ${
                    isActive ? "opacity-0" : "opacity-100"
                  }`}
                  aria-hidden="true"
                />

                {/* Base resting content */}
                <div className="flex h-full flex-1 flex-col justify-between px-6 py-8 pr-5">
                  <div>
                    <div className="text-foreground">{SERVICE_ICONS[idx]}</div>
                    <h3 className="mt-7 text-[25px] font-bold leading-[1.2] tracking-[-0.02em] text-foreground">
                      {service.title}
                    </h3>
                  </div>

                  <div className="relative mt-8 h-[136px] w-full overflow-hidden rounded-[8px] bg-surface">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>

                {/* Bottom-to-top animated reveal panel */}
                <div
                  className={`absolute inset-0 z-20 flex flex-col justify-between overflow-hidden rounded-[10px] bg-navy px-7 py-8 text-white transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive ? "translate-y-0" : "pointer-events-none translate-y-full"
                  }`}
                >
                  <Image
                    src={service.image}
                    alt=""
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    aria-hidden="true"
                    className="pointer-events-none object-cover object-center opacity-22"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#181c22]/96 via-[#20252d]/88 to-[#2e1a1c]/88"
                    aria-hidden="true"
                  />

                  <div
                    className={`relative z-10 transition-all duration-500 delay-75 ${
                      isActive ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
                    }`}
                  >
                    <div className="text-white">{SERVICE_ICONS[idx]}</div>
                    <h3 className="mt-7 text-[25px] font-bold leading-[1.2] tracking-[-0.02em] text-white">
                      {service.title}
                    </h3>
                    <p className="mt-5 text-[15px] leading-[1.6] text-white/85">
                      {service.description}
                    </p>
                  </div>

                  <div
                    className={`relative z-10 mt-8 transition-all duration-500 delay-100 ${
                      isActive ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
                    }`}
                  >
                    <Link
                      href={`/services/${service.id}`}
                      onClick={(event) => event.stopPropagation()}
                      className="inline-flex items-center gap-3 text-[15px] font-semibold text-white transition-colors hover:text-[#ff7a7f]"
                    >
                      <span>{SERVICES_SECTION_CONTENT.knowMore}</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-brand text-white transition-colors hover:bg-brand-hover">
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
