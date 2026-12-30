"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import { DETAIL_MODAL_CONTENT, DETAIL_MODAL_DEFAULTS } from "@/content/detailModal";

export interface DetailModalItem {
  id: string;
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  imageMode?: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  highlights: string[];
  specs?: { label: string; value: string }[];
  noteLabel?: string;
  noteText?: string;
  ctaLabel?: string;
  ctaHref?: string;
}

interface DetailModalProps {
  items: DetailModalItem[];
  activeIndex: number | null;
  onClose: () => void;
  onSelectIndex: (index: number) => void;
}

export function DetailModal({
  items,
  activeIndex,
  onClose,
  onSelectIndex,
}: DetailModalProps) {
  const item = activeIndex !== null ? items[activeIndex] ?? null : null;
  const canCycle = items.length > 1;

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      } else if (canCycle && event.key === "ArrowRight") {
        onSelectIndex((activeIndex + 1) % items.length);
      } else if (canCycle && event.key === "ArrowLeft") {
        onSelectIndex((activeIndex - 1 + items.length) % items.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeIndex, canCycle, items.length, onClose, onSelectIndex]);

  if (!item || activeIndex === null) return null;

  const isLight = item.imageMode === "contain-light";

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-navy/75 p-4 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-[10px] border border-border bg-white shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={DETAIL_MODAL_CONTENT.closeDetails}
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
                isLight ? "bg-white" : "bg-[#101827]"
              }`}
            >
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className={
                  isLight
                    ? "object-contain p-6"
                    : item.useEnhancedFilter
                      ? "hardware-photo-card object-cover object-center"
                      : "object-cover object-center"
                }
              />
            </div>

            <div className="p-6 sm:p-7">
              {item.eyebrow && (
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
                  {item.eyebrow}
                </p>
              )}
              <h3
                id="detail-modal-title"
                className={`text-2xl font-bold tracking-tight text-white sm:text-3xl ${
                  item.eyebrow ? "mt-2" : ""
                }`}
              >
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {item.description}
              </p>
              {item.noteText && (
                <p className="mt-4 border-t border-white/15 pt-4 text-xs leading-relaxed text-white/70">
                  {item.noteLabel && (
                    <span className="font-semibold text-white">
                      {item.noteLabel}:{" "}
                    </span>
                  )}
                  {item.noteText}
                </p>
              )}
            </div>
          </div>

          {/* Right: Highlights, specs & controls */}
          <div className="flex flex-col justify-between p-6 sm:p-8">
            <div>
              <h4 className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                {DETAIL_MODAL_CONTENT.keyDetails}</h4>
              <ul className="mt-3 space-y-2.5 text-sm text-foreground/90">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5">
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
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              {item.specs && item.specs.length > 0 && (
                <>
                  <h4 className="mt-7 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {DETAIL_MODAL_CONTENT.overview}</h4>
                  <dl className="mt-3 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-border pt-4 sm:grid-cols-2">
                    {item.specs.map((spec) => (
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
                </>
              )}
            </div>

            {/* Footer actions */}
            <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-5">
              {canCycle ? (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSelectIndex(
                        (activeIndex - 1 + items.length) % items.length
                      )
                    }
                    aria-label={DETAIL_MODAL_CONTENT.previousItem}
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
                    onClick={() =>
                      onSelectIndex((activeIndex + 1) % items.length)
                    }
                    aria-label={DETAIL_MODAL_CONTENT.nextItem}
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
              ) : (
                <span />
              )}

              <Link
                href={item.ctaHref ?? DETAIL_MODAL_DEFAULTS.defaultCtaHref}
                onClick={onClose}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[5px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                <span>{item.ctaLabel ?? DETAIL_MODAL_DEFAULTS.defaultCtaLabel}</span>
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
  );
}
