// components/ServicesSection.tsx content: every user-visible string moved out of the markup.

export const SERVICES_SECTION_CONTENT = {
  services: "Services",
  builtForFleetsThatDemand: "Built for fleets that demand reliability.",
  services2: "/services",
  viewAllServices: "View all services →",
  knowMore: "Know more",
} as const;

export type SERVICES_SECTIONContent = typeof SERVICES_SECTION_CONTENT;
