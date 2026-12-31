"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  HARDWARE_BRANDS,
  HARDWARE_DEVICES,
  type HardwareBrand,
} from "@/content/hardware";
import { HARDWARE_SHOWCASE_CONTENT } from "@/content/hardwareShowcase";

type BrandFilter = "All" | HardwareBrand;

export function HardwareShowcase() {
  const [brand, setBrand] = useState<BrandFilter>("All");
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const filteredDevices =
    brand === "All"
      ? HARDWARE_DEVICES
      : HARDWARE_DEVICES.filter((device) => device.brand === brand);

  return (
    <section className="bg-surface py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header + brand filter */}
        <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {HARDWARE_SHOWCASE_CONTENT.eyebrow}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              {HARDWARE_SHOWCASE_CONTENT.heading}
            </h2>
            <p className="mt-2 text-[15px] text-muted">
              {HARDWARE_SHOWCASE_CONTENT.description}
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label={HARDWARE_SHOWCASE_CONTENT.filterAriaLabel}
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

        {/* 3D flip cards matching AccessoriesShowcase */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredDevices.map((device) => {
            const isLight = device.imageMode === "contain-light";
            const isFlipped = Boolean(flippedIds[device.id]);

            return (
              <div
                key={device.id}
                id={device.id}
                className="h-[410px] scroll-mt-24 [perspective:1200px] sm:h-[420px]"
              >
                <article
                  onClick={() => toggleFlip(device.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      toggleFlip(device.id);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`${device.name} — ${
                    isFlipped ? "click to show photo" : "click to view details"
                  }`}
                  className={`relative h-full w-full cursor-pointer rounded-[10px] transition-transform duration-700 ease-out [transform-style:preserve-3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* Front face: real device photo, name & Details button */}
                  <div className="group absolute inset-0 flex flex-col items-center justify-between rounded-[10px] border border-border bg-white p-6 shadow-sm transition-colors duration-300 [backface-visibility:hidden] hover:border-brand/50 hover:shadow-[0_18px_40px_-24px_rgba(227,27,35,0.25)]">
                    <div
                      className={`relative flex w-full flex-1 items-center justify-center overflow-hidden ${
                        isLight ? "bg-white" : "bg-surface"
                      }`}
                    >
                      <Image
                        src={device.image}
                        alt={device.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className={
                          isLight
                            ? "object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-105"
                            : device.useEnhancedFilter
                              ? "hardware-photo-card object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                              : "object-cover object-center transition-transform duration-300 ease-out group-hover:scale-105"
                        }
                      />
                    </div>

                    <div className="mt-4 flex w-full flex-col items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                        {device.brand}
                      </span>
                      <h3 className="text-center text-lg font-bold tracking-[-0.01em] text-foreground transition-colors duration-200 group-hover:text-brand">
                        {device.name}
                      </h3>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFlip(device.id);
                        }}
                        className="mt-1 inline-flex cursor-pointer items-center gap-2 rounded-[5px] bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                      >
                        <span>{HARDWARE_SHOWCASE_CONTENT.detailsLabel}</span>
                        <svg
                          width="13"
                          height="13"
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
                      </button>
                    </div>
                  </div>

                  {/* Back face: description, full-specs link & Back button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-between rounded-[10px] border border-white/10 border-t-[3px] border-t-brand bg-[#1a1f26] p-7 text-center text-white shadow-[0_20px_45px_-12px_rgba(26,31,38,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex flex-1 flex-col items-center justify-center">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
                        {device.brand} · {device.category}
                      </p>
                      <h3 className="mt-2.5 text-xl font-bold tracking-[-0.015em] text-white">
                        {device.name}
                      </h3>
                      <p className="mt-3.5 text-[15px] leading-relaxed text-white/85">
                        {device.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFlip(device.id);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/20"
                      >
                        <svg
                          width="13"
                          height="13"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M12.5 8h-9M7 4.5L3.5 8 7 11.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{HARDWARE_SHOWCASE_CONTENT.backLabel}</span>
                      </button>

                      <Link
                        href={`/products/hardware/${device.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-[5px] bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                      >
                        <span>{HARDWARE_SHOWCASE_CONTENT.knowMoreLabel}</span>
                        <svg
                          width="13"
                          height="13"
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
                      </Link>
                    </div>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
