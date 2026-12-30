import Link from "next/link";
import { PRODUCTS_DATA } from "@/data/site";
import { EditorialCard } from "./EditorialCard";

interface ProductsSectionProps {
  surface?: "white" | "muted";
  showHeader?: boolean;
}

export function ProductsSection({
  surface = "muted",
  showHeader = true,
}: ProductsSectionProps) {
  return (
    <section
      id="products"
      className={`scroll-mt-20 ${
        showHeader ? "py-20 lg:py-24" : "pt-8 pb-16 lg:pt-10 lg:pb-20"
      } ${
        surface === "muted"
          ? "border-y border-border bg-surface"
          : "bg-background"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {showHeader && (
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
                Products
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
                Hardware, Software &amp; Accessories built to work together.
              </h2>
            </div>
            <Link
              href="/products"
              className="text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
            >
              Explore all products →
            </Link>
          </div>
        )}

        <div
          className={`grid grid-cols-1 gap-7 md:grid-cols-3 ${
            showHeader ? "mt-12" : ""
          }`}
        >
          {PRODUCTS_DATA.map((product) => (
            <EditorialCard
              key={product.id}
              id={product.id}
              title={product.name}
              description={product.description}
              image={product.image}
              imageAlt={product.imageAlt}
              href={`/products/${product.slug}`}
              imageMode={product.imageMode}
              useEnhancedFilter={product.useEnhancedFilter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
