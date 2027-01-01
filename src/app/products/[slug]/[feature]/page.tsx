import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { PRODUCTS_DATA, getProductBySlug } from "@/content/products";
import { HARDWARE_DEVICES } from "@/content/hardware";
import { toCapabilitySlug } from "@/lib/slug";
import { PRODUCT_FEATURE_PAGE_CONTENT } from "@/content/productFeaturePage";
import { RelatedProductsSection } from "@/components/RelatedProductsSection";

interface ResolvedFeature {
  eyebrow: string;
  title: string;
  description: string;
  noteLabel?: string;
  noteText?: string;
  image: string;
  imageAlt: string;
  imageMode?: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  highlights: string[];
  specs: { label: string; value: string }[];
  backLabel: string;
  backHref: string;
}

function resolveFeature(slug: string, feature: string): ResolvedFeature | null {
  if (slug === "hardware") {
    const device = HARDWARE_DEVICES.find((item) => item.id === feature);
    if (!device) return null;
    return {
      eyebrow: `${device.brand} · ${device.category}`,
      title: device.name,
      description: device.description,
      noteLabel: PRODUCT_FEATURE_PAGE_CONTENT.bestForLabel,
      noteText: device.targetUse,
      image: device.image,
      imageAlt: device.imageAlt,
      imageMode: device.imageMode,
      useEnhancedFilter: device.useEnhancedFilter,
      highlights: device.features,
      specs: device.specs,
      backLabel: PRODUCT_FEATURE_PAGE_CONTENT.backToHardwareLabel,
      backHref: PRODUCT_FEATURE_PAGE_CONTENT.backToHardwareHref,
    };
  }

  const product = getProductBySlug(slug);
  if (!product) return null;

  const capability = product.capabilities.find(
    (cap) => toCapabilitySlug(cap.title) === feature
  );
  if (!capability) return null;

  const displayName = product.headline ?? product.name;

  return {
    eyebrow: `${displayName} · ${PRODUCT_FEATURE_PAGE_CONTENT.featureEyebrowSuffix}`,
    title: capability.title,
    description: capability.description,
    noteLabel: PRODUCT_FEATURE_PAGE_CONTENT.platformLabel,
    noteText: product.longDescription,
    image: capability.image,
    imageAlt: capability.imageAlt,
    useEnhancedFilter: capability.useEnhancedFilter,
    highlights: [
      capability.description,
      `${PRODUCT_FEATURE_PAGE_CONTENT.includedPrefix} ${displayName}`,
      PRODUCT_FEATURE_PAGE_CONTENT.supportHighlight,
      PRODUCT_FEATURE_PAGE_CONTENT.workflowHighlight,
    ],
    specs: product.techSpecs,
    backLabel: `${PRODUCT_FEATURE_PAGE_CONTENT.backToProductPrefix} ${product.name}`,
    backHref: `/products/${product.slug}`,
  };
}

export function generateStaticParams() {
  const hardwareParams = HARDWARE_DEVICES.map((device) => ({
    slug: "hardware",
    feature: device.id,
  }));

  const capabilityParams = PRODUCTS_DATA.filter(
    (product) => product.slug !== "hardware"
  ).flatMap((product) =>
    product.capabilities.map((cap) => ({
      slug: product.slug,
      feature: toCapabilitySlug(cap.title),
    }))
  );

  return [...hardwareParams, ...capabilityParams];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string; feature: string }>;
}): Promise<Metadata> {
  const { slug, feature } = await params;
  const resolved = resolveFeature(slug, feature);
  if (!resolved) {
    return { title: PRODUCT_FEATURE_PAGE_CONTENT.notFoundTitle };
  }
  return {
    title: `${resolved.title} — Telemko`,
    description: resolved.description,
  };
}

function FeatureDetailFallback() {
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

async function FeatureDetailContent({
  params,
}: {
  params: Promise<{ slug: string; feature: string }>;
}) {
  const { slug, feature } = await params;
  const item = resolveFeature(slug, feature);

  if (!item) {
    notFound();
  }

  const isLight = item.imageMode === "contain-light";

  return (
    <>
      <section className="bg-background py-12 lg:py-16">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-14 lg:px-10">
          <div
            className={`relative min-h-[340px] w-full overflow-hidden rounded-[10px] border border-border sm:min-h-[420px] lg:h-full lg:min-h-[500px] ${
              isLight ? "bg-white" : "bg-surface"
            }`}
          >
            <Image
              src={item.image}
              alt={item.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={
                isLight
                  ? "object-contain p-6"
                  : item.useEnhancedFilter
                    ? "hardware-photo-card object-cover object-center"
                    : "object-cover object-center"
              }
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              {item.eyebrow}
            </p>
            <h1 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-5xl">
              {item.title}
            </h1>
            <p className="mt-4 text-[16px] leading-relaxed text-muted">
              {item.description}
            </p>

            {item.noteText && (
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {item.noteLabel && (
                  <span className="font-semibold text-foreground">
                    {item.noteLabel}:{" "}
                  </span>
                )}
                {item.noteText}
              </p>
            )}

            <ul className="mt-7 space-y-3 border-t border-border pt-6 text-[15px] text-foreground/90">
              {item.highlights.map((highlight) => (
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
              {item.specs.map((spec) => (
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
                href={PRODUCT_FEATURE_PAGE_CONTENT.quoteHref}
                className="inline-flex h-11 items-center justify-center rounded-[5px] bg-brand px-7 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {PRODUCT_FEATURE_PAGE_CONTENT.requestQuoteLabel}</Link>
              <Link
                href={item.backHref}
                className="inline-flex h-11 items-center justify-center rounded-[5px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                {item.backLabel}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {slug === "hardware" && (
        <RelatedProductsSection
          category="hardware"
          currentId={feature}
          products={HARDWARE_DEVICES}
          hrefPrefix="/products/hardware"
        />
      )}

      <GetInTouchBanner />
    </>
  );
}

export default function ProductFeatureDetailPage({
  params,
}: {
  params: Promise<{ slug: string; feature: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<FeatureDetailFallback />}>
          <FeatureDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
