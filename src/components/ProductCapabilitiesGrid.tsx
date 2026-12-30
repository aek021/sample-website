"use client";

import { useState } from "react";
import type { ProductCapability } from "@/data/site";
import { EditorialCard } from "./EditorialCard";
import { DetailModal, type DetailModalItem } from "./DetailModal";

interface ProductCapabilitiesGridProps {
  productName: string;
  capabilities: ProductCapability[];
  specs: { label: string; value: string }[];
}

export function ProductCapabilitiesGrid({
  productName,
  capabilities,
  specs,
}: ProductCapabilitiesGridProps) {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  const modalItems: DetailModalItem[] = capabilities.map((cap, idx) => ({
    id: `${productName.toLowerCase()}-${idx}`,
    eyebrow: `${productName} Feature`,
    title: cap.title,
    description: cap.description,
    image: cap.image,
    imageAlt: cap.imageAlt,
    useEnhancedFilter: cap.useEnhancedFilter,
    highlights: [
      cap.description,
      `Integrated directly inside Telemko ${productName}`,
      "Supported by 24/7 customer service and lifetime product assistance",
      "Configured around your fleet's unique operational workflow",
    ],
    specs: specs.slice(0, 4),
    ctaLabel: "Request details",
    ctaHref: "/contact#contact",
  }));

  return (
    <>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
        {capabilities.map((cap, idx) => (
          <EditorialCard
            key={cap.title}
            title={cap.title}
            description={cap.description}
            image={cap.image}
            imageAlt={cap.imageAlt}
            href="/contact#contact"
            useEnhancedFilter={cap.useEnhancedFilter}
            onKnowMore={() => setModalIndex(idx)}
          />
        ))}
      </div>

      <DetailModal
        items={modalItems}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(index) => setModalIndex(index)}
      />
    </>
  );
}
