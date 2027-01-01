import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { ACCESSORIES_DATA } from "@/content/accessories";
import { PRODUCT_FEATURE_PAGE_CONTENT } from "@/content/productFeaturePage";
import { RelatedProductsSection } from "@/components/RelatedProductsSection";

interface ResolvedAccessory {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

function resolveAccessory(id: string): ResolvedAccessory | null {
  return ACCESSORIES_DATA.find((item) => item.id === id) ?? null;
}

export function generateStaticParams() {
  return ACCESSORIES_DATA.map((item) => ({
    id: item.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const item = resolveAccessory(id);
  if (!item) {
    return { title: PRODUCT_FEATURE_PAGE_CONTENT.notFoundTitle };
  }
  return {
    title: `${item.name} — Telemko Accessories`,
    description: item.description,
  };
}

function AccessoryDetailFallback() {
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

async function AccessoryDetailContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const item = resolveAccessory(id);

  if (!item) {
    notFound();
  }

  return (
    <>
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <div className="relative min-h-[340px] w-full overflow-hidden rounded-[10px] border border-border bg-surface sm:min-h-[420px] lg:h-full lg:min-h-[500px]">
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-6"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Telemko Accessories
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-5xl">
              {item.name}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              {item.description}
            </p>

            <ul className="mt-7 space-y-3 border-t border-border pt-6 text-[15px] text-foreground/90">
              {[
                item.description,
                "Compatible with Telemko tracking terminals and fleet management software",
                PRODUCT_FEATURE_PAGE_CONTENT.supportHighlight,
                PRODUCT_FEATURE_PAGE_CONTENT.workflowHighlight,
              ].map((highlight) => (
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

            <dl className="mt-7 grid grid-cols-1 gap-x-6 gap-y-4 border-y border-border py-5 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  {PRODUCT_FEATURE_PAGE_CONTENT.bestForLabel}
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  Fleet vehicles, trailers, and cargo equipment
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-brand">
                  Category
                </dt>
                <dd className="mt-1 text-sm font-semibold text-foreground">
                  Telemko Accessory
                </dd>
              </div>
            </dl>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href={PRODUCT_FEATURE_PAGE_CONTENT.quoteHref}
                className="inline-flex h-11 items-center justify-center rounded-[5px] bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {PRODUCT_FEATURE_PAGE_CONTENT.requestQuoteLabel}
              </Link>
              <Link
                href="/products/accessories"
                className="inline-flex h-11 items-center justify-center rounded-[5px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                ← Back to Accessories
              </Link>
            </div>
          </div>
        </div>
      </section>

      <RelatedProductsSection
        category="accessories"
        currentId={id}
        products={ACCESSORIES_DATA}
        hrefPrefix="/products/accessories"
      />

      <GetInTouchBanner />
    </>
  );
}

export default function AccessoryDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<AccessoryDetailFallback />}>
          <AccessoryDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}