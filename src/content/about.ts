// About section content. Every sentence shown in the About block lives here.

import type { CtaLink } from "./types";

export interface Pillar {
  title: string;
  items: string[];
}

export interface AboutContent {
  id: string;
  eyebrow: string;
  heading: string;
  paragraphs: string[];
  diagramImage: string;
  diagramAlt: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  knowMoreCta: CtaLink;
  illustrationImage: string;
  illustrationAlt: string;
  missionLabel: string;
  mission: string;
  promiseLabel: string;
  promiseIntro: string;
}

export const PILLARS = [
  {
    title: "Software & Hardware",
    items: ["Made in Europe", "99.8% Build Quality", "Easy to Use"],
  },
  {
    title: "Connectivity & Support",
    items: [
      "Lifetime Support",
      "Installed by trained professionals",
      "Hassle-free customer support",
    ],
  },
];

export const PROMISE_VALUES = [
  "Reliability",
  "Exceptional Customer Service",
  "World Class Quality",
];

export const ABOUT_CONTENT: AboutContent = {
  id: "about",
  eyebrow: "About Us",
  heading: "About Us",
  paragraphs: [
    "We are a telematics-based company delivering GPS tracking and real-time vehicle monitoring\u2014helping businesses lower vehicle expenses, reduce risk, and increase revenue.",
    "Our complete transport management solution works as one integrated system: European GPS hardware and accessories, real-time monitoring software, connectivity, and dedicated support.",
  ],
  diagramImage: "/images/image.png",
  diagramAlt:
    "Hardware plus Software plus Accessories plus Support equals Full Solution",
  primaryCta: { label: "Contact our team", href: "/contact#contact" },
  secondaryCta: { label: "Explore hardware", href: "/products/hardware" },
  knowMoreCta: { label: "Know more", href: "/about" },
  illustrationImage: "/parts 2.jpg",
  illustrationAlt:
    "Exploded vehicle silhouette assembled from precision automotive components",
  missionLabel: "Our Mission",
  mission:
    "\u201cWe support our customers to reduce costs, save time and improve their efficiency by providing integrated transport telematics solutions with exceptional customer experience.\u201d",
  promiseLabel: "Our Promise",
  promiseIntro:
    "Dedicated to delivering the best service focused on three core characteristics:",
};
