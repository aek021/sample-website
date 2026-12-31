// components/ServicesSection.tsx content: every user-visible string moved out of the markup.

export const SERVICES_SECTION_CONTENT = {
  eyebrow: "Services",
  heading: "Built for fleets that demand reliability.",
  viewAllHref: "/services",
  viewAllLabel: "View all services →",
  knowMoreLabel: "Know more",
} as const;

export type ServicesSectionContent = typeof SERVICES_SECTION_CONTENT;
