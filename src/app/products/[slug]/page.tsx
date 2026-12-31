import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { HardwareShowcase } from "@/components/HardwareShowcase";
import { AccessoriesShowcase } from "@/components/AccessoriesShowcase";
import { KeyFeaturesTabs } from "@/components/KeyFeaturesTabs";
import { Footer } from "@/components/Footer";
import { PRODUCTS_DATA, getProductBySlug } from "@/content/products";
import { PRODUCT_DETAIL_PAGE_CONTENT } from "@/content/productDetailPage";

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
      {/* Centered compact header with title and short description */}
      <section className="border-b border-border bg-surface py-12 lg:py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <h1 className="text-4xl font-bold leading-tight tracking-[-0.025em] text-foreground sm:text-5xl">
            {product.headline ?? product.name}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-muted sm:text-lg">
            {product.tagline}
          </p>
        </div>
      </section>

      {/* Product accessories showcase (name + photo + animated hover thought balloon) */}
      {product.slug === "accessories" && <AccessoriesShowcase />}

      {product.slug === "software" && (
        <KeyFeaturesTabs
          heading={PRODUCT_DETAIL_PAGE_CONTENT.keyFeaturesHeading}
          subtitle={PRODUCT_DETAIL_PAGE_CONTENT.softwareFeaturesSubtitle}
          capabilities={product.capabilities}
        />
      )}

      {product.slug === "hardware" && <HardwareShowcase />}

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
