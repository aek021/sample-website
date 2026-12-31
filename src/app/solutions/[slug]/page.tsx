import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { SOLUTIONS_DATA, getSolutionBySlug } from "@/content/solutions";

export function generateStaticParams() {
  return SOLUTIONS_DATA.map((solution) => ({
    slug: solution.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);
  if (!solution) {
    return { title: "Solution Not Found — Telemko" };
  }
  return {
    title: `${solution.title} — Telemko`,
    description: solution.description,
  };
}

function SolutionDetailFallback() {
  return (
    <section className="bg-background py-14 lg:py-20">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div className="min-h-[340px] rounded-[10px] bg-surface lg:min-h-[480px]" />
        <div className="flex flex-col justify-center space-y-4">
          <div className="h-4 w-32 rounded bg-surface" />
          <div className="h-11 w-3/4 rounded bg-surface" />
          <div className="h-24 w-full rounded bg-surface" />
        </div>
      </div>
    </section>
  );
}

async function SolutionDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = getSolutionBySlug(slug);

  if (!solution) {
    notFound();
  }

  return (
    <>
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <div className="relative min-h-[340px] w-full overflow-hidden rounded-[10px] border border-border bg-surface sm:min-h-[420px] lg:h-full lg:min-h-[500px]">
            <Image
              src={solution.image}
              alt={solution.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover object-center"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {solution.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-5xl">
              {solution.title}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              {solution.longDescription}
            </p>

            <ul className="mt-7 space-y-3 border-t border-border pt-6 text-[15px] text-foreground/90">
              {solution.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 shrink-0 text-brand"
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

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-border py-5">
              {solution.specs.map((spec) => (
                <div key={spec.label}>
                  <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                    {spec.label}
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-foreground">
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/quote#quote"
                className="inline-flex h-11 items-center justify-center rounded-[5px] bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Get a Quote
              </Link>
              <Link
                href="/services#solutions"
                className="inline-flex h-11 items-center justify-center rounded-[5px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:border-brand-hover hover:text-brand"
              >
                ← Back to Services
              </Link>
            </div>
          </div>
        </div>
      </section>

      {solution.howItWorks && (
        <section className="border-t border-border bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {solution.howItWorks.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
                {solution.howItWorks.heading}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {solution.howItWorks.steps.map((step) => (
                <article
                  key={step.number}
                  className="rounded-[10px] border border-border border-t-[3px] border-t-brand bg-background p-7"
                >
                  <span className="font-mono text-sm font-bold text-brand">
                    {step.number}
                  </span>
                  <h3 className="mt-3 text-xl font-bold tracking-tight text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {step.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {solution.features && (
        <section className="border-t border-border bg-background py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {solution.features.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
                {solution.features.heading}
              </h2>
            </div>

            <div
              className={`mt-10 grid grid-cols-1 gap-6 ${
                solution.features.items.length === 3
                  ? "md:grid-cols-3"
                  : "sm:grid-cols-2 lg:grid-cols-4"
              }`}
            >
              {solution.features.items.map((item) => (
                <article
                  key={item.title}
                  className="rounded-[10px] border border-border bg-surface p-7"
                >
                  <h3 className="text-lg font-bold tracking-tight text-foreground">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {solution.sensors && (
        <section className="border-t border-border bg-surface py-16 lg:py-20">
          <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                {solution.sensors.eyebrow}
              </p>
              <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
                {solution.sensors.heading}
              </h2>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {solution.sensors.items.map((sensor) => (
                <article
                  key={sensor.title}
                  className="rounded-[10px] border border-border bg-background p-7"
                >
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {sensor.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {sensor.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      <GetInTouchBanner />
    </>
  );
}

export default function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<SolutionDetailFallback />}>
          <SolutionDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
