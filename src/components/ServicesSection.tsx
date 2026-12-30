"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  useEnhancedFilter?: boolean;
  icon: React.ReactNode;
}

const SERVICES: ServiceItem[] = [
  {
    title: "Quality Products",
    description:
      "From our software to hardware, all are made by high class Engineers from Europe with 99.8% build quality.",
    image: "/images/ruptela-hero.jpg",
    imageAlt: "European-made Ruptela Model FM-Eco4 GPS tracker terminal",
    useEnhancedFilter: true,
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
  },
  {
    title: "Business Solution",
    description:
      "Our business professionals will help you to maximize your business profit through our services.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician running diagnostic software on a fleet vehicle",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <path
          d="M17 15l-9 9 9 9M31 15l9 9-9 9"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "24/7 Support",
    description:
      "We are all about customer service. Get all the support you need wherever and whenever needed.",
    image: "/images/customer satisfaction.jpg",
    imageAlt: "Customer consulting with a dedicated service specialist",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <rect x="8" y="9" width="32" height="11" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
        <rect x="8" y="26" width="17" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
        <rect x="30" y="26" width="10" height="13" rx="2.5" stroke="currentColor" strokeWidth="2.1" />
      </svg>
    ),
  },
  {
    title: "Professional Installation",
    description:
      "Trained professionals will install the required hardware in your vehicle.",
    image: "/images/repairing.avif",
    imageAlt: "Trained technician calibrating vehicle hardware and sensors",
    icon: (
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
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
  },
];

export function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="services" className="bg-background py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-12 flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Services
            </p>
            <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
              Built for fleets that demand reliability.
            </h2>
          </div>
        </div>

        {/* 4-column interactive editorial cards matching the reference image */}
        <div
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;

            return (
              <article
                key={service.title}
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
                className={`group relative flex min-h-[430px] cursor-pointer flex-col justify-between overflow-hidden outline-none transition-all duration-300 lg:min-h-[470px] ${
                  isActive
                    ? "rounded-[10px] bg-[#06132b] px-7 py-8 text-white shadow-[0_24px_55px_-22px_rgba(6,19,43,0.5)]"
                    : "bg-background py-8 pr-3 pl-6 text-foreground"
                }`}
              >
                {/* Thick vertical gray left bar on inactive cards */}
                {!isActive && (
                  <span
                    className="absolute top-0 bottom-0 left-0 w-[4px] bg-[#858c97]"
                    aria-hidden="true"
                  />
                )}

                {/* Subtle dark-tinted background photo when active */}
                {isActive && (
                  <>
                    <Image
                      src={service.image}
                      alt=""
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      aria-hidden="true"
                      className={`pointer-events-none object-cover object-center opacity-25 ${
                        service.useEnhancedFilter ? "hardware-photo" : ""
                      }`}
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#071636]/90 via-[#041028]/82 to-[#030b1c]/95"
                      aria-hidden="true"
                    />
                  </>
                )}

                {/* Top content: icon + title + description (visible when active) */}
                <div className="relative z-10">
                  <div
                    className={`transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#0b1930]"
                    }`}
                  >
                    {service.icon}
                  </div>

                  <h3
                    className={`mt-7 text-[25px] font-bold leading-[1.2] tracking-[-0.02em] transition-colors duration-300 ${
                      isActive ? "text-white" : "text-[#0b1930]"
                    }`}
                  >
                    {service.title}
                  </h3>

                  {isActive && (
                    <p className="mt-6 text-[15px] leading-[1.6] text-white/85">
                      {service.description}
                    </p>
                  )}
                </div>

                {/* Bottom slot: thumbnail photo (inactive) OR Know more CTA (active) */}
                <div className="relative z-10 mt-8">
                  {isActive ? (
                    <Link
                      href="/services"
                      className="inline-flex items-center gap-3 text-[15px] font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      <span>Know more</span>
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-[4px] bg-white text-brand transition-transform group-hover:translate-x-0.5">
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
                  ) : (
                    <div className="relative h-[126px] w-full overflow-hidden rounded-[8px] bg-[#141c28]">
                      <Image
                        src={service.image}
                        alt={service.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className={`object-cover object-center transition-transform duration-500 group-hover:scale-105 ${
                          service.useEnhancedFilter ? "hardware-photo-card" : ""
                        }`}
                      />
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
