// Page content for /services: search metadata and the page hero.

import type { Metadata } from "next";
import type { PageHeroProps } from "@/components/PageHero";

export interface StaticPageContent {
  metadata: Metadata;
  hero: PageHeroProps;
}

export const SERVICES_PAGE: StaticPageContent & { sectionTitle: string } = {
  metadata: {
    title: "Services — Telemko | Monitoring Assets",
    description:
      "Explore Telemko's European-engineered GPS products, business solutions, professional vehicle installation, and 24/7 fleet support.",
  },
  sectionTitle: "Our Services",
  hero: {
    eyebrow: "Services",
    title: "Services built to keep your fleet under control.",
    description:
      "Quality European products, practical business solutions, trained vehicle installation, and dependable 24/7 customer support.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician running vehicle diagnostics with laptop",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services" },
    ],
  },
};
