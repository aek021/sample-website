// Home page hero banner content.
// Edit the strings below to change what the hero shows.

import type { CtaLink } from "./types";

export interface HeroContent {
  id: string;
  image: string;
  imageAlt: string;
  heading: string;
  description: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
}

export const HERO_CONTENT: HeroContent = {
  id: "home",
  image: "/images/images.jpg",
  imageAlt: "Commercial fleet vehicles inside a modern automotive service center",
  heading: "Welcome to Telemko!",
  description: "We offer a complete transport management solution.",
  primaryCta: { label: "Contact Us", href: "/contact#contact" },
  secondaryCta: { label: "Explore Products", href: "/products" },
};
