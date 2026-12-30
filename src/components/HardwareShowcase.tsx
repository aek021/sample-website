"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  HARDWARE_BRANDS,
  HARDWARE_DEVICES,
  type HardwareBrand,
  type HardwareDevice,
} from "@/data/hardware";

type BrandFilter = "All" | HardwareBrand;

export function HardwareShowcase() {
  const [brand, setBrand] = useState<BrandFilter>("All");
  const [selectedDevice, setSelectedDevice] = useState<HardwareDevice | null>(
    null
  );

  const filteredDevices =
    brand === "All"
      ? HARDWARE_DEVICES
      : HARDWARE_DEVICES.filter((device) => device.brand === brand);

  useEffect(() => {
    if (!selectedDevice) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedDevice(null);
      } else if (event.key === "ArrowRight") {
        const idx = filteredDevices.findIndex((d) => d.id === selectedDevice.id);
        if (idx !== -1) {
          setSelectedDevice(filteredDevices[(idx + 1) % filteredDevices.length]);
        }
      } else if (event.key === "ArrowLeft") {
        const idx = filteredDevices.findIndex((d) => d.id === selectedDevice.id);
        if (idx !== -1) {
          setSelectedDevice(
            filteredDevices[
              (idx - 1 + filteredDevices.length) % filteredDevices.length
            ]
          );
        }
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedDevice, filteredDevices]);

  const handleCycle = (direction: -1 | 1) => {
    if (!selectedDevice) return;
    const idx = filteredDevices.findIndex((d) => d.id === selectedDevice.id);
    if (idx === -1) return;
    const nextIdx =
      (idx + direction + filteredDevices.length) % filteredDevices.length;
    setSelectedDevice(filteredDevices[nextIdx]);
  };

  return (
    <>
      <section className="border-t border-border bg-surface py-16 lg:py-24">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          {/* Header + brand filter */}
          <div className="flex flex-col items-start justify-between gap-6 border-b border-border pb-7 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                European GPS Trackers
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
                Hardware Devices
              </h2>
              <p className="mt-2 text-[15px] text-muted">
                Hover to preview or click any device card to inspect full
                specifications, supported interfaces, and target vehicles.
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-2.5"
              role="tablist"
              aria-label="Filter hardware by manufacturer"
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
                    onClick={() => {
                      setBrand(item);
                      setSelectedDevice(null);
                    }}
                    className={`inline-flex h-10 items-center gap-2 rounded-[5px] border px-4 text-sm font-semibold transition-colors ${
                      isActive
                        ? "border-brand bg-brand text-white"
                        : "border-border-strong bg-white text-foreground hover:border-brand/50 hover:text-brand"
                    }`}
                  >
                    <span>{item}</span>
                    <span
                      className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                        isActive
                          ? "bg-white/20 text-white"
                          : "bg-surface text-muted"
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive hover + click cards matching EditorialCard layout */}
          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredDevices.map((device) => {
              const isLight = device.imageMode === "contain-light";

              return (
                <article
                  key={device.id}
                  id={device.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => setSelectedDevice(device)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedDevice(device);
                    }
                  }}
                  aria-label={`View specifications for ${device.name}`}
                  className="group relative flex scroll-mt-24 cursor-pointer flex-col overflow-hidden rounded-[10px] border border-border bg-white outline-none transition-all duration-300 hover:-translate-y-1 hover:border-brand/55 hover:shadow-[0_22px_48px_-24px_rgba(0,82,236,0.28)] focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-brand/30"
                >
                  {/* Clean photo header */}
                  <div
                    className={`relative aspect-[16/10] w-full overflow-hidden ${
                      isLight ? "bg-white" : "bg-[#101827]"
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

                  {/* Body */}
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <h3 className="text-[21px] font-bold leading-snug tracking-[-0.015em] text-[#0b1930] transition-colors group-hover:text-brand">
                      {device.name}
                    </h3>
                    <p className="mt-3 flex-1 text-[14.5px] leading-[1.6] text-[#5c6878]">
                      {device.description}
                    </p>

                    <div className="mt-6 flex items-center justify-between pt-1">
                      <span className="inline-flex items-center gap-2.5 text-[14.5px] font-semibold text-[#0b1930] transition-colors group-hover:text-brand">
                        <span>Know more</span>
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-[4px] bg-brand text-white transition-transform duration-300 group-hover:translate-x-1">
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

                  {/* Subtle bottom hover accent bar */}
                  <span
                    className="h-[3px] w-full origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100"
                    aria-hidden="true"
                  />
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Click-to-inspect specification modal */}
      {selectedDevice && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 p-4 backdrop-blur-xs sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="hardware-modal-title"
          onClick={() => setSelectedDevice(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[10px] border border-border bg-white shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Close button */}
            <button
              type="button"
              onClick={() => setSelectedDevice(null)}
              aria-label="Close device specifications"
              className="absolute top-4 right-4 z-20 inline-flex h-9 w-9 items-center justify-center rounded-[5px] border border-border bg-white text-foreground shadow-sm transition-colors hover:border-brand hover:text-brand"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M4 4l8 8M12 4l-8 8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-[0.92fr_1.08fr]">
              {/* Left: Photo & summary */}
              <div className="flex flex-col justify-between bg-navy text-white">
                <div
                  className={`relative aspect-[16/11] w-full overflow-hidden ${
                    selectedDevice.imageMode === "contain-light"
                      ? "bg-white"
                      : "bg-[#101827]"
                  }`}
                >
                  <Image
                    src={selectedDevice.image}
                    alt={selectedDevice.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className={
                      selectedDevice.imageMode === "contain-light"
                        ? "object-contain p-6"
                        : selectedDevice.useEnhancedFilter
                          ? "hardware-photo-card object-cover object-center"
                          : "object-cover object-center"
                    }
                  />
                </div>

                <div className="p-6 sm:p-7">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#6aa3ff]">
                    {selectedDevice.brand} · {selectedDevice.category}
                  </p>
                  <h3
                    id="hardware-modal-title"
                    className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl"
                  >
                    {selectedDevice.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-white/80">
                    {selectedDevice.description}
                  </p>
                  <p className="mt-4 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/70">
                    <span className="font-semibold text-white">Best for:</span>{" "}
                    {selectedDevice.targetUse}
                  </p>
                </div>
              </div>

              {/* Right: Key features, specs & actions */}
              <div className="flex flex-col justify-between p-6 sm:p-8">
                <div>
                  <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    Key Features
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
                    {selectedDevice.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8.5l3 3 6-6.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <h4 className="mt-7 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    Technical Specifications
                  </h4>
                  <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-border pt-4 sm:grid-cols-2">
                    {selectedDevice.specs.map((spec) => (
                      <div key={spec.label}>
                        <dt className="font-mono text-[10px] uppercase tracking-[0.12em] text-muted">
                          {spec.label}
                        </dt>
                        <dd className="mt-0.5 text-sm font-semibold text-foreground">
                          {spec.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Modal footer controls */}
                <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleCycle(-1)}
                      aria-label="Previous hardware device"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-border-strong text-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M10 3.5L5.5 8l4.5 4.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCycle(1)}
                      aria-label="Next hardware device"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[5px] border border-border-strong text-foreground transition-colors hover:border-brand hover:text-brand"
                    >
                      <svg
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="M6 3.5L10.5 8 6 12.5"
                          stroke="currentColor"
                          strokeWidth="1.9"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </button>
                  </div>

                  <Link
                    href="/contact#contact"
                    className="inline-flex h-11 items-center justify-center gap-2 rounded-[5px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    <span>Request quote</span>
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
                        strokeWidth="2.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
