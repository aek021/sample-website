import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { FeatureSplitBand } from "@/components/FeatureSplitBand";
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
    <>
      <section className="grid w-full grid-cols-1 border-b border-border lg:min-h-[calc(100vh-86px)] lg:grid-cols-2">
        <div className="min-h-[340px] bg-surface sm:min-h-[420px] lg:min-h-[calc(100vh-86px)]" />
        <div className="flex flex-col justify-center bg-navy px-6 py-16 lg:px-14 xl:px-20">
          <div className="max-w-xl space-y-4">
            <div className="h-14 w-72 rounded bg-white/15" />
            <div className="h-5 w-96 max-w-full rounded bg-white/10" />
          </div>
        </div>
      </section>
      <section className="bg-background py-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:px-10">
          <div className="h-20 w-72 rounded bg-surface" />
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
            <div className="h-20 rounded bg-surface" />
            <div className="h-20 rounded bg-surface" />
            <div className="h-20 rounded bg-surface" />
            <div className="h-20 rounded bg-surface" />
          </div>
        </div>
      </section>
    </>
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

  const primaryItems = solution.features
    ? solution.features.items
    : solution.highlights.map((item) => ({
        title: item,
        description: `Included with Telemko ${solution.title} for dependable fleet visibility and control.`,
      }));

  const primaryHeading = solution.features
    ? solution.features.heading
    : `Our ${solution.title} capabilities`;

  return (
    <>
      <PageHero
        title={solution.title}
        description={solution.longDescription}
        image={solution.image}
        imageAlt={solution.imageAlt}
        primaryCta={{ label: "Get a Quote", href: "/quote#quote" }}
        secondaryCta={{ label: "← Back to Services", href: "/services#solutions" }}
      />

      <FeatureSplitBand
        heading={primaryHeading}
        items={primaryItems}
        surface="white"
      />

      {solution.howItWorks && (
        <FeatureSplitBand
          heading={solution.howItWorks.heading}
          items={solution.howItWorks.steps.map((step) => ({
            title: `${step.number}. ${step.title}`,
            description: step.description,
          }))}
          surface="muted"
        />
      )}

      {solution.sensors && (
        <FeatureSplitBand
          heading={solution.sensors.heading}
          items={solution.sensors.items}
          surface="white"
        />
      )}

      <section className="border-t border-border bg-surface py-12 lg:py-14">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <dl className="grid grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
            {solution.specs.map((spec) => (
              <div
                key={spec.label}
                className="border-l border-border-strong pl-4"
              >
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  {spec.label}
                </dt>
                <dd className="mt-1 text-sm font-bold text-foreground">
                  {spec.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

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
