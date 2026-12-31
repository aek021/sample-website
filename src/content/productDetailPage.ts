// app/products/[slug]/page.tsx content: every user-visible string moved out of the markup.

export const PRODUCT_DETAIL_PAGE_CONTENT = {
  products: "/products",
  backToProducts: "← Back to Products",
  keyFeatures: "Key Features",
  keyFeaturesHeading: "Key features",
  hardwareFeaturesSubtitle:
    "European-engineered capabilities built to deliver accurate tracking, power resilience, and continuous fleet reliability.",
  softwareFeaturesSubtitle:
    "Key capabilities inside TelemkoTrack designed to simplify daily fleet work, from live location to final KPI reports.",
} as const;

export type PRODUCT_DETAIL_PAGEContent = typeof PRODUCT_DETAIL_PAGE_CONTENT;
