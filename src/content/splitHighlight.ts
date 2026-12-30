// Split highlight band under the hero: photo on the left, copy on the right.

import type { CtaLink } from "./types";

export interface SplitHighlightContent {
  id: string;
  image: string;
  imageAlt: string;
  featuredLabel: string;
  featuredValue: string;
  badge: string;
  eyebrow: string;
  heading: string;
  description: string;
  cta: CtaLink;
}

export const SPLIT_HIGHLIGHT_CONTENT: SplitHighlightContent = {
  id: "specifications",
  image: "/images/images (1).jpg",
  imageAlt: "Trained Telemko technician smiling in a modern vehicle service bay",
  featuredLabel: "Featured Hardware",
  featuredValue: "Ruptela · Model FM-Eco4",
  badge: "CE · E26 Certified",
  eyebrow: "Telemko",
  heading: "Welcome To Telemko",
  description:
    "Every Telemko GPS tracker is engineered in Europe for continuous telematics accuracy, resilient vehicle power handling, and clear real-time insight across your entire fleet.",
  cta: { label: "Request a Call", href: "/contact#contact" },
};
