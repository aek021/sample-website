import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { HardwareShowcase } from "@/components/HardwareShowcase";
import { AccessoriesShowcase } from "@/components/AccessoriesShowcase";
import { KeyFeaturesTabs } from "@/components/KeyFeaturesTabs";
import { TelemkoAppSection } from "@/components/TelemkoAppSection";
import { Footer } from "@/components/Footer";
import { PRODUCTS_DATA, getProductBySlug } from "@/content/products";
import { PRODUCT_DETAIL_PAGE_CONTENT } from "@/content/productDetailPage";
import { SOFTWARE_APP_CONTENT } from "@/content/softwareApp";

export function generateStaticParams() {
  return PRODUCTS_DATA.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) {
    return { title: "Product Not Found — Telemko" };
  }
  return {
    title: `${product.name} — Telemko Products`,
    description: product.description,
  };
}

function ProductDetailFallback() {
  return (
    <section className="border-b border-border bg-surface py-12 lg:py-16">
      <div className="mx-auto flex max-w-2xl flex-col items-center space-y-3 px-6 text-center">
        <div className="h-11 w-56 rounded bg-border/60" />
        <div className="h-5 w-80 max-w-full rounded bg-border/60" />
      </div>
    </section>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return (
    <>
      {/* Centered product hero — clean white header + CTA + preview frame for Software */}
      {product.slug === "software" && (
        <section className="bg-background pt-14 pb-10 lg:pt-18 lg:pb-12">
          <div className="mx-auto max-w-[1040px] px-6 text-center lg:px-10">
            <p className="text-sm font-semibold tracking-[-0.01em] text-brand sm:text-[15px]">
              {product.tagline}
            </p>
            <h1 className="mt-3 text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-foreground sm:text-5xl lg:text-[56px]">
              {product.headline ?? product.name}
            </h1>
            <div className="mx-auto mt-5 max-w-2xl space-y-3 text-base leading-[1.68] text-muted sm:text-[17px]">
              {SOFTWARE_APP_CONTENT.overviewParagraphs.map((text) => (
                <p key={text}>{text}</p>
              ))}
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                href={SOFTWARE_APP_CONTENT.ctaHref}
                className="inline-flex h-12 items-center justify-center rounded-[5px] bg-brand px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {SOFTWARE_APP_CONTENT.ctaLabel}
              </Link>
            </div>

            <div className="mx-auto mt-12 max-w-[920px] overflow-hidden rounded-[18px] border-[10px] border-[#1a1f26] bg-[#1a1f26] shadow-[0_32px_70px_-28px_rgba(26,31,38,0.45)] sm:mt-14">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[10px] bg-surface">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover object-center"
                />
              </div>
            </div>
          </div>
        </section>
      )}

      {(product.slug === "hardware" || product.slug === "accessories") && (
        <>
          <HardwareShowcase />
          <AccessoriesShowcase />
        </>
      )}

      {product.slug === "software" && (
        <>
          <KeyFeaturesTabs
            heading={PRODUCT_DETAIL_PAGE_CONTENT.keyFeaturesHeading}
            subtitle={PRODUCT_DETAIL_PAGE_CONTENT.softwareFeaturesSubtitle}
            capabilities={product.capabilities}
          />
          <TelemkoAppSection />
        </>
      )}

      <GetInTouchBanner />
    </>
  );
}

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Suspense fallback={<ProductDetailFallback />}>
          <ProductDetailContent params={params} />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}