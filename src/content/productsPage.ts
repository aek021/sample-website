// Page content for /products: search metadata and the page hero.

import type { Metadata } from "next";
import type { PageHeroProps } from "@/components/PageHero";

export interface StaticPageContent {
  metadata: Metadata;
  hero: PageHeroProps;
}

export const PRODUCTS_PAGE: StaticPageContent = {
  metadata: {
    title: "Products — Telemko | Hardware, Software & Accessories",
    description:
      "Discover Telemko's European-manufactured GPS hardware, proactive fleet monitoring software, and telemetry accessories.",
  },
  hero: {
    eyebrow: "Products",
    title: "Hardware, Software & Accessories.",
    description:
      "Best quality GPS trackers made in Europe, paired with customer-adjustable monitoring software and scalable telemetry accessories.",
    image: "/images/thumb.jpg",
    imageAlt: "Precision automotive hardware inspection and tools",
    useEnhancedFilter: true,
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Products" },
    ],
  },
};
