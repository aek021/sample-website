// app/services/[slug]/page.tsx content: every user-visible string moved out of the markup.

export const SERVICE_DETAIL_PAGE_CONTENT = {
  notFoundTitle: "Service Not Found — Telemko",
  contactHref: "/contact#contact",
  servicesHref: "/services",
  backToServicesLabel: "← Back to Services",
  defaultCtaLabel: "Contact us",
} as const;

export type ServiceDetailPageContent = typeof SERVICE_DETAIL_PAGE_CONTENT;
