import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { Navbar } from "@/components/Navbar";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { EditorialCard } from "@/components/EditorialCard";
import { HardwareShowcase } from "@/components/HardwareShowcase";
import { Footer } from "@/components/Footer";
import { PRODUCTS_DATA, getProductBySlug } from "@/data/site";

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
    <section className="bg-background pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
        <div className="min-h-[340px] w-full rounded-md bg-surface sm:min-h-[420px] lg:min-h-[500px]" />
        <div className="flex flex-col justify-center space-y-4">
          <div className="h-10 w-3/4 rounded bg-surface" />
          <div className="h-24 w-full rounded bg-surface" />
        </div>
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

  const isLight = product.imageMode === "contain-light";

  return (
    <>
      <section className="bg-background pt-8 pb-16 lg:pt-10 lg:pb-20">
        <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-stretch gap-10 px-6 lg:grid-cols-2 lg:gap-12 lg:px-10">
          <div
            className={`relative min-h-[340px] w-full overflow-hidden rounded-md border border-border sm:min-h-[420px] lg:h-full lg:min-h-[500px] ${
              isLight ? "bg-white" : "bg-[#101827]"
            }`}
          >
            <Image
              src={product.image}
              alt={product.imageAlt}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={
                isLight
                  ? "object-contain p-6"
                  : "hardware-photo-card object-cover object-center"
              }
            />
          </div>

          <div className="flex flex-col justify-center">
            <h1 className="text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
              {product.headline ??
                `${product.name} built for reliable asset control.`}
            </h1>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              {product.longDescription}
            </p>
            {product.extraDescription && (
              <p className="mt-3 text-[15px] leading-relaxed text-muted">
                {product.extraDescription}
              </p>
            )}

            <dl className="mt-8 grid grid-cols-1 gap-x-6 gap-y-4 border-y border-border py-6 sm:grid-cols-2">
              {product.techSpecs.map((spec) => (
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

            <div className="mt-8">
              <Link
                href="/products"
                className="inline-flex h-11 items-center justify-center rounded-[4px] border border-border-strong px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                ← Back to Products
              </Link>
            </div>
          </div>
        </div>

        {/* Product capabilities (non-hardware products) */}
        {product.slug !== "hardware" && (
          <div className="mx-auto mt-16 max-w-[1360px] px-6 lg:px-10">
            {product.capabilitiesHeading && (
              <div className="mb-10 max-w-2xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                  Key Features
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-[-0.02em] text-foreground sm:text-3xl">
                  {product.capabilitiesHeading}
                </h2>
              </div>
            )}
            <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
              {product.capabilities.map((cap) => (
                <EditorialCard
                  key={cap.title}
                  title={cap.title}
                  description={cap.description}
                  image={cap.image}
                  imageAlt={cap.imageAlt}
                  href="/contact#contact"
                  useEnhancedFilter={cap.useEnhancedFilter}
                />
              ))}
            </div>
          </div>
        )}
      </section>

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
