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
    title: "Redefining logistics with complete fleet control.",
    description:
      "We combine European-grade GPS hardware, real-time monitoring software, and lifetime customer support to help transport businesses reduce costs, protect assets, and maximize profits.",
    image: "/images/customer satisfaction.jpg",
    imageAlt: "Telemko service specialist consulting with a fleet customer",
  },
};
