// Page content for /solutions: search metadata and the page hero.

import type { Metadata } from "next";
import type { PageHeroProps } from "@/components/PageHero";

export interface StaticPageContent {
  metadata: Metadata;
  hero: PageHeroProps;
}

export const SOLUTIONS_PAGE: StaticPageContent = {
  metadata: {
    title: "Solutions — Telemko | Fleet, Fuel, Eco Drive & Cargo Security",
    description:
      "Explore Telemko's fleet monitoring, fuel control, Eco Drive, and vehicle & cargo security solutions built to cut operating costs and protect commercial assets.",
  },
  hero: {
    title: "Complete telematics solutions for every fleet.",
    description:
      "Monitor vehicles in real time, stop fuel theft, coach safer driving habits, and protect valuable cargo with integrated hardware and TelemkoTrack software.",
    image: "/images/record.jpg",
    imageAlt: "Fleet technician reviewing live telematics solutions on a tablet",
  },
};
