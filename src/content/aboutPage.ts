// Page content for /about: search metadata and the page hero.

import type { Metadata } from "next";
import type { PageHeroProps } from "@/components/PageHero";

export interface StaticPageContent {
  metadata: Metadata;
  hero: PageHeroProps;
}

export const ABOUT_PAGE: StaticPageContent = {
  metadata: {
    title: "About Us — Telemko | Monitoring Assets",
    description:
      "Learn about Telemko's dedication to exceptional quality GPS tracking products, European engineering standards, and customer service.",
  },
  hero: {
    title: "Redefine Logistics",
    description:
      "Telemko is a telematics-based company delivering GPS tracking, real-time vehicle monitoring, and exceptional customer service.",
    image: "/images/customer satisfaction.jpg",
    imageAlt: "Telemko service specialist consulting with a fleet customer",
  },
};
