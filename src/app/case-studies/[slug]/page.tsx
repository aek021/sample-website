import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import {
  CASE_STUDIES_DATA,
  getCaseStudyBySlug,
} from "@/data/case-studies";

export function generateStaticParams() {
  return CASE_STUDIES_DATA.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case Study Not Found — Telemko" };
  }
  return {
    title: `${study.title} — Telemko Case Studies`,
    description: study.description,
  };
}

function CaseStudyDetailFallback() {
  return (
    <>
      <section className="grid w-full grid-cols-1 border-b border-border lg:min-h-[calc(100vh-86px)] lg:grid-cols-2">
        <div className="min-h-[340px] bg-surface sm:min-h-[420px] lg:min-h-[calc(100vh-86px)]" />
        <div className="flex flex-col justify-center bg-navy px-6 py-16 lg:px-14 xl:px-20">
          <div className="max-w-xl lg:ml-0 lg:mr-auto lg:w-full">
            <div className="h-14 w-72 rounded bg-white/15" />
            <div className="mt-5 h-5 w-80 max-w-full rounded bg-white/10" />
          </div>
        </div>
      </section>
      <section className="bg-background py-20 lg:py-24">
        <div className="mx-auto max-w-[1360px] space-y-6 px-6 lg:px-10">
          <div className="h-28 w-full rounded-md bg-surface" />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="h-44 rounded-md bg-surface" />
            <div className="h-44 rounded-md bg-surface" />
          </div>
        </div>
      </section>
    </>
  );
}

async function CaseStudyDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={study.title}
        description={study.description}
        image={study.image}
        imageAlt={study.imageAlt}
        useEnhancedFilter={study.useEnhancedFilter}
      />

      <section className="bg-background pt-8 pb-16 lg:pt-10 lg:pb-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          {/* Metadata strip */}
          <dl className="grid grid-cols-2 gap-6 rounded-[10px] border border-border bg-surface p-6 sm:p-8 lg:grid-cols-4">
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                Category
              </dt>
              <dd className="mt-1.5 text-sm font-bold text-foreground">
                {study.category}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                Client Profile
              </dt>
              <dd className="mt-1.5 text-sm font-bold text-foreground">
                {study.client}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                Industry
              </dt>
              <dd className="mt-1.5 text-sm font-bold text-foreground">
                {study.industry}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                Fleet Scope
              </dt>
              <dd className="mt-1.5 text-sm font-bold text-foreground">
                {study.fleetSize}
              </dd>
            </div>
          </dl>

          {/* Challenge & Solution split */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
            <article className="rounded-[10px] border border-border bg-white p-7 sm:p-9">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                The Challenge
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground">
                What needed to be solved
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-muted">
                {study.challenge}
              </p>
            </article>

            <article className="rounded-[10px] border border-border bg-white p-7 sm:p-9">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                The Solution
              </p>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-foreground">
                How Telemko delivered
              </h2>
              <p className="mt-4 text-[15px] leading-[1.7] text-muted">
                {study.solution}
              </p>
            </article>
          </div>

          {/* Results row + preview image */}
          <div className="mt-12 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
              {study.results.map((result) => (
                <div
                  key={result.label}
                  className="rounded-[10px] border border-border bg-surface p-6 text-center"
                >
                  <p className="font-mono text-3xl font-bold tracking-tight text-brand sm:text-4xl">
                    {result.value}
                  </p>
                  <p className="mt-2 text-sm font-medium text-muted">
                    {result.label}
                  </p>
                </div>
              ))}
            </div>

            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] border border-border bg-[#101827]">
              <Image
                src={study.image}
                alt={study.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className={
                  study.useEnhancedFilter
                    ? "hardware-photo-card object-cover object-center"
                    : "object-cover object-center"
                }
              />
            </div>
          </div>

          <div className="mt-12">
            <Link
              href="/case-studies"
              className="inline-flex h-11 items-center justify-center rounded-[4px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              ← Back to Case Studies
            </Link>
          </div>
        </div>
      </section>

      <GetInTouchBanner />
    </>
  );
}

export default function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<CaseStudyDetailFallback />}>
          <CaseStudyDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
