import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { FeatureSplitBand } from "@/components/FeatureSplitBand";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { SERVICES_DATA } from "@/content/services";
import { SERVICE_DETAIL_PAGE_CONTENT } from "@/content/serviceDetailPage";

export function generateStaticParams() {
  return SERVICES_DATA.map((service) => ({
    slug: service.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES_DATA.find((item) => item.id === slug);
  if (!service) {
    return { title: SERVICE_DETAIL_PAGE_CONTENT.notFoundTitle };
  }
  return {
    title: `${service.title} — Telemko Services`,
    description: service.description,
  };
}

function ServiceDetailFallback() {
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

async function ServiceDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = SERVICES_DATA.find((item) => item.id === slug);

  if (!service) {
    notFound();
  }

  return (
    <>
      <PageHero
        title={service.title}
        description={service.description}
        image={service.image}
        imageAlt={service.imageAlt}
        primaryCta={{
          label: service.ctaLabel ?? SERVICE_DETAIL_PAGE_CONTENT.defaultCtaLabel,
          href: SERVICE_DETAIL_PAGE_CONTENT.contactHref,
        }}
        secondaryCta={{
          label: SERVICE_DETAIL_PAGE_CONTENT.backToServicesLabel,
          href: SERVICE_DETAIL_PAGE_CONTENT.servicesHref,
        }}
      />

      <FeatureSplitBand
        heading={service.featureHeading}
        items={service.featureItems}
        surface="white"
      />

      {service.specs && service.specs.length > 0 && (
        <section className="border-t border-border bg-surface py-12 lg:py-14">
          <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-8 px-6 lg:flex-row lg:items-center lg:px-10">
            <dl className="grid w-full flex-1 grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4">
              {service.specs.map((spec) => (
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

            <Link
              href={SERVICE_DETAIL_PAGE_CONTENT.contactHref}
              className="inline-flex h-11 shrink-0 items-center justify-center rounded-[5px] bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              {service.ctaLabel ?? SERVICE_DETAIL_PAGE_CONTENT.defaultCtaLabel}
            </Link>
          </div>
        </section>
      )}

      <GetInTouchBanner />
    </>
  );
}

export default function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<ServiceDetailFallback />}>
          <ServiceDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
