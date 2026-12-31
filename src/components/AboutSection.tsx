import Image from "next/image";
import Link from "next/link";

import { ABOUT_CONTENT, PILLARS, PROMISE_VALUES } from "@/content/about";

export function AboutSection({ compactTop = false }: { compactTop?: boolean }) {
  return (
    <section
      id="about"
      className={`border-t border-border bg-surface scroll-mt-20 ${
        compactTop ? "pt-8 pb-16 lg:pt-10 lg:pb-20" : "py-20 lg:py-24"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Top split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            {ABOUT_CONTENT.eyebrow !== ABOUT_CONTENT.heading && (
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {ABOUT_CONTENT.eyebrow}
              </p>
            )}
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              {ABOUT_CONTENT.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {ABOUT_CONTENT.paragraphs[0]}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              {ABOUT_CONTENT.paragraphs[1]}
            </p>

            {/* Hardware + Software + Accessories + Support = Full Solution diagram */}
            <div className="relative mt-7 aspect-[16/9] w-full max-w-md overflow-hidden">
              <Image
                src={ABOUT_CONTENT.diagramImage}
                alt={ABOUT_CONTENT.diagramAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-contain object-left mix-blend-multiply"
              />
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              {!compactTop && (
                <Link
                  href={ABOUT_CONTENT.knowMoreCta.href}
                  className="group inline-flex h-11 items-center justify-center gap-2 rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  <span>{ABOUT_CONTENT.knowMoreCta.label}</span>
                  <svg
                    width="13"
                    height="13"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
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
              )}
              <Link
                href={ABOUT_CONTENT.primaryCta.href}
                className={`inline-flex h-11 items-center justify-center rounded-[4px] px-6 text-sm font-semibold transition-colors ${
                  compactTop
                    ? "bg-brand text-white hover:bg-brand-hover"
                    : "border border-border-strong bg-background text-foreground hover:bg-surface"
                }`}
              >
                {ABOUT_CONTENT.primaryCta.label}
              </Link>
              <Link
                href={ABOUT_CONTENT.secondaryCta.href}
                className="inline-flex h-11 items-center justify-center rounded-[4px] border border-border-strong bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                {ABOUT_CONTENT.secondaryCta.label}
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            {/* Pure-white vehicle parts illustration seamlessly blended onto the section */}
            <div className="relative mx-auto aspect-[16/8] w-full max-w-xl overflow-hidden">
              <Image
                src={ABOUT_CONTENT.illustrationImage}
                alt={ABOUT_CONTENT.illustrationAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-contain object-center mix-blend-multiply"
              />
            </div>

            {/* Software & Hardware / Connectivity & Support */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[10px] border border-border bg-white p-6"
                >
                  <h3 className="text-base font-bold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2 text-sm text-muted">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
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
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Short Mission & Promise strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[10px] border border-border bg-white p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              {ABOUT_CONTENT.missionLabel}
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
              {ABOUT_CONTENT.mission}
            </p>
          </div>

          <div className="rounded-[10px] border border-border bg-white p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              {ABOUT_CONTENT.promiseLabel}
            </p>
            <p className="mt-3 text-sm text-muted">
              {ABOUT_CONTENT.promiseIntro}
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {PROMISE_VALUES.map((value) => (
                <span
                  key={value}
                  className="rounded-[5px] border border-brand/20 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
