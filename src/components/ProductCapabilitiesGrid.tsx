import { EditorialCard } from "./EditorialCard";
import type { ProductCapability } from "@/data/site";

export function toCapabilitySlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

interface ProductCapabilitiesGridProps {
  productSlug: "software" | "accessories" | "hardware";
  capabilities: ProductCapability[];
}

export function ProductCapabilitiesGrid({
  productSlug,
  capabilities,
}: ProductCapabilitiesGridProps) {
  return (
    <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
      {capabilities.map((cap) => (
        <EditorialCard
          key={cap.title}
          title={cap.title}
          description={cap.description}
          image={cap.image}
          imageAlt={cap.imageAlt}
          href={`/products/${productSlug}/${toCapabilitySlug(cap.title)}`}
          useEnhancedFilter={cap.useEnhancedFilter}
        />
      ))}
    </div>
  );
}
