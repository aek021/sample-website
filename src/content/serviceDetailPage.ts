// app/services/[slug]/page.tsx content: every user-visible string moved out of the markup.

export const SERVICE_DETAIL_PAGE_CONTENT = {
  contactContact: "/contact#contact",
  services: "/services",
  backToServices: "← Back to Services",
} as const;

export type SERVICE_DETAIL_PAGEContent = typeof SERVICE_DETAIL_PAGE_CONTENT;
