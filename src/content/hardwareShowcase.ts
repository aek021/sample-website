// components/HardwareShowcase.tsx content: every user-visible string moved out of the markup.

export const HARDWARE_SHOWCASE_CONTENT = {
  eyebrow: "European GPS Trackers",
  heading: "Hardware Devices",
  description:
    "Select any device card to flip for a quick overview or open its full specifications page.",
  filterAriaLabel: "Filter hardware by manufacturer",
  knowMoreLabel: "Know more",
  detailsLabel: "Details",
  backLabel: "Back",
} as const;

export type HardwareShowcaseContent = typeof HARDWARE_SHOWCASE_CONTENT;
