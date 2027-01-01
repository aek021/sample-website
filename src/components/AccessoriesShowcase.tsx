"use client";

import Image from "next/image";
import { useState } from "react";
import { ACCESSORIES_DATA } from "@/content/accessories";
import { ACCESSORIES_SHOWCASE_CONTENT } from "@/content/accessoriesShowcase";
import Link from "next/link";

export function AccessoriesShowcase() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="accessories" className="scroll-mt-[88px] border-t border-border bg-background py-14 lg:py-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {ACCESSORIES_SHOWCASE_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            {ACCESSORIES_SHOWCASE_CONTENT.heading}
          </h2>
          <p className="mt-2 text-[15px] text-muted">
            {ACCESSORIES_SHOWCASE_CONTENT.description}
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {ACCESSORIES_DATA.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);

            return (
              <div
                key={item.id}
                className="h-[380px] [perspective:1200px] sm:h-[395px]"
              >
                <article
                  onClick={() => toggleFlip(item.id)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      toggleFlip(item.id);
                    }
                  }}
                  tabIndex={0}
                  aria-label={`${item.name} — ${isFlipped ? "click to show photo" : "click to view details"}`}
                  className={`relative h-full w-full cursor-pointer rounded-[10px] transition-transform duration-700 ease-out [transform-style:preserve-3d] focus:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 focus-visible:ring-offset-2 ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* Front face: photo, product name & Details button */}
                  <div className="group absolute inset-0 flex flex-col items-center justify-between rounded-[10px] border border-border bg-white p-6 shadow-sm transition-colors duration-300 [backface-visibility:hidden] hover:border-brand/50 hover:shadow-[0_18px_40px_-24px_rgba(227,27,35,0.25)]">
                    <div className="relative flex w-full flex-1 items-center justify-center overflow-hidden bg-white">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        className="object-contain p-3 transition-transform duration-300 ease-out group-hover:scale-105"
                      />
                    </div>

                    <div className="mt-4 flex w-full flex-col items-center gap-3">
                      <h2 className="text-center text-lg font-bold tracking-[-0.01em] text-foreground transition-colors duration-200 group-hover:text-brand">
                        {item.name}
                      </h2>

                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFlip(item.id);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                      >
                        <span>Details</span>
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

                  {/* Back face: description + flip back button */}
                  <div className="absolute inset-0 flex flex-col items-center justify-between rounded-[10px] border border-white/10 border-t-[3px] border-t-brand bg-[#1a1f26] p-7 text-center text-white shadow-[0_20px_45px_-12px_rgba(26,31,38,0.45)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex flex-1 flex-col items-center justify-center">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
                        Accessory Details
                      </p>
                      <h2 className="mt-2.5 text-xl font-bold tracking-[-0.015em] text-white">
                        {item.name}
                      </h2>
                      <p className="mt-4 text-[15.5px] leading-relaxed text-white/85">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleFlip(item.id);
                        }}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-[5px] border border-white/25 bg-white/10 px-5 py-2 text-sm font-semibold text-white transition-colors hover:border-white/40 hover:bg-white/20"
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
                        <span>Back</span>
                      </button>

                      <Link
                        href={`/products/accessories/${item.id}`}
                        onClick={(event) => event.stopPropagation()}
                        className="inline-flex items-center gap-2 rounded-[5px] bg-brand px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                      >
                        <span>Know More</span>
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
