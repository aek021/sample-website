import Link from "next/link";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { POLICY_PAGE_LAYOUT_CONTENT } from "@/content/policyPageLayout";

export interface PolicySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

interface PolicyPageLayoutProps {
  title: string;
  subtitle: string;
  lastUpdated: string;
  dateLabel?: string;
  sections: PolicySection[];
}

export function PolicyPageLayout({
  title,
  subtitle,
  lastUpdated,
  dateLabel = "Last updated",
  sections,
}: PolicyPageLayoutProps) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 bg-surface">
        {/* Header band */}
        <section className="border-b border-white/10 bg-navy py-14 text-white lg:py-20">
          <div className="mx-auto max-w-[960px] px-6 lg:px-10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#ff7a7f]">
              Legal &amp; Compliance
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.025em] sm:text-5xl">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-white/80 sm:text-base">
              {subtitle}
            </p>
            <p className="mt-5 font-mono text-xs text-white/55">
              {dateLabel}: {lastUpdated}
            </p>
          </div>
        </section>

        {/* Policy body */}
        <section className="py-12 lg:py-16">
          <div className="mx-auto max-w-[960px] px-6 lg:px-10">
            <div className="space-y-8 rounded-[10px] border border-border bg-white p-7 sm:p-10 lg:p-12">
              {sections.map((section, idx) => (
                <article
                  key={section.heading}
                  className={idx > 0 ? "border-t border-border pt-8" : ""}
                >
                  <h2 className="text-xl font-bold tracking-tight text-foreground sm:text-2xl">
                    {section.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-[15px] leading-[1.7] text-muted">
                    {section.paragraphs.map((text) => (
                      <p key={text}>{text}</p>
                    ))}
                  </div>
                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2 text-[15px] text-foreground/85">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-2.5">
                          <span
                            className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </article>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-8">
                <Link
                  href="/"
                  className="inline-flex h-11 items-center justify-center rounded-[5px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand-hover hover:text-brand"
                >
                  {POLICY_PAGE_LAYOUT_CONTENT.backToHomeLabel}
                </Link>
                <Link
                  href="/contact#contact"
                  className="inline-flex h-11 items-center justify-center rounded-[5px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  {POLICY_PAGE_LAYOUT_CONTENT.contactCtaLabel}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
