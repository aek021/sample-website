// Page content for /contact: search metadata and the page hero.

import type { Metadata } from "next";
import type { PageHeroProps } from "@/components/PageHero";

export interface StaticPageContent {
  metadata: Metadata;
  hero: PageHeroProps;
}

export const CONTACT_PAGE: StaticPageContent = {
  metadata: {
    title: "Contact Us — Telemko | Monitoring Assets",
    description:
      "Reach Telemko for sales inquiries, hardware specifications, custom fleet software, installation scheduling, and 24/7 support.",
  },
  hero: {
    eyebrow: "Contact",
    title: "Get in touch with Telemko.",
    description:
      "Reach out for product specifications, custom software planning, installation scheduling, or 24/7 customer support.",
    image: "/images/images (1).jpg",
    imageAlt: "Friendly Telemko specialist ready to help your fleet",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Contact" },
    ],
  },
};
