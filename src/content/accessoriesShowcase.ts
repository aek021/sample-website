// components/AccessoriesShowcase.tsx content: section header and labels.

export const ACCESSORIES_SHOWCASE_CONTENT = {
  eyebrow: "Telemetry Sensors & Kits",
  heading: "Accessories",
  description:
    "Select any accessory card to flip for a quick overview of its role in your fleet.",
} as const;

export type AccessoriesShowcaseContent = typeof ACCESSORIES_SHOWCASE_CONTENT;
