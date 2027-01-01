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
    "We are telematics-based company. We provide transport management system based on GPS tracking and real-time vehicle monitoring and control. We provide world class hardware and software technology with exceptional customer service. We help our customers to reduce vehicle's expense and increase revenue with our solutions.",
    "Our transport management solutions supports customers which rely on transportation in business to remove or minimize the risks associated with vehicle investment, improving efficiency, productivity and reducing their overall transportation and staff costs. Full transport management solution consists of the following parts that work together as a one system – hardware part (GPS tracking device and accessories), software part (real-time vehicle monitoring and control system), connectivity and support.",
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
