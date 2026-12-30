"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  HARDWARE_BRANDS,
  HARDWARE_DEVICES,
  type HardwareBrand,
} from "@/data/hardware";
import { HARDWARE_SHOWCASE_CONTENT } from "@/content/hardwareShowcase";

type BrandFilter = "All" | HardwareBrand;

export function HardwareShowcase() {
  const [brand, setBrand] = useState<BrandFilter>("All");

  const filteredDevices =
    brand === "All"
      ? HARDWARE_DEVICES
      : HARDWARE_DEVICES.filter((device) => device.brand === brand);

  return (
    <section className="border-t border-border bg-surface py-16 lg:py-24">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header + brand filter */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {HARDWARE_SHOWCASE_CONTENT.europeanGPSTrackers}</p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              {HARDWARE_SHOWCASE_CONTENT.hardwareDevices}</h2>
            <p className="mt-2 text-[15px] text-muted">
              {HARDWARE_SHOWCASE_CONTENT.selectAnyDeviceCardTo}</p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label={HARDWARE_SHOWCASE_CONTENT.filterHardwareByManufacturer}
          >
            {HARDWARE_BRANDS.map((item) => {
              const isActive = brand === item;
              const count =
                item === "All"
                  ? HARDWARE_DEVICES.length
                  : HARDWARE_DEVICES.filter((d) => d.brand === item).length;

              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setBrand(item)}
                  className={`inline-flex h-10 cursor-pointer items-center gap-2 rounded-[5px] border px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-brand bg-brand text-white hover:border-brand-hover hover:bg-brand-hover"
                      : "border-border-strong bg-white text-foreground hover:border-brand-hover hover:text-brand"
                  }`}
                >
                  <span>{item}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive ? "bg-white/20 text-white" : "bg-surface text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Interactive cards linking to independent /products/hardware/[slug] pages */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredDevices.map((device) => {
            const isLight = device.imageMode === "contain-light";

            return (
              <Link
                key={device.id}
                id={device.id}
                href={`/products/hardware/${device.id}`}
                className="group relative flex scroll-mt-24 flex-col overflow-hidden rounded-[10px] border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-brand/50 hover:shadow-[0_22px_48px_-24px_rgba(227,27,35,0.25)]"
              >
                <div
                  className={`relative aspect-[16/10] w-full overflow-hidden ${
                    isLight ? "bg-white" : "bg-surface"
                  }`}
                >
                  <Image
                    src={device.image}
                    alt={device.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className={
                      isLight
                        ? "object-contain p-5 transition-transform duration-500 group-hover:scale-105"
                        : device.useEnhancedFilter
                          ? "hardware-photo-card object-cover object-center transition-transform duration-500 group-hover:scale-105"
                          : "object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    }
                  />
                </div>

                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="text-[21px] font-bold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                    {device.name}
                  </h3>
                  <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-muted">
                    {device.description}
                  </p>

                  <div className="mt-6 flex items-center justify-between pt-1">
                    <span className="inline-flex items-center gap-2.5 text-[14.5px] font-semibold text-foreground transition-colors group-hover:text-brand">
                      <span>{HARDWARE_SHOWCASE_CONTENT.knowMore}</span>
                      <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-brand text-white transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand-hover">
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                            stroke="currentColor"
                            strokeWidth="2.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </span>
                    <span className="font-mono text-[11px] font-medium text-muted transition-colors group-hover:text-brand">
                      {device.brand}
                    </span>
                  </div>
                </div>

                <span
                  className="h-[3px] w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
