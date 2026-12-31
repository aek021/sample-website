// app/products/[slug]/[feature]/page.tsx content: every user-visible string moved out of the markup.

export const PRODUCT_FEATURE_PAGE_CONTENT = {
  notFoundTitle: "Details Not Found — Telemko",
  quoteHref: "/quote#quote",
  requestQuoteLabel: "Get a Quote",
  bestForLabel: "Best for",
  platformLabel: "Platform",
  featureEyebrowSuffix: "Feature",
  backToHardwareLabel: "← Back to Hardware",
  backToHardwareHref: "/products/hardware",
  backToProductPrefix: "← Back to",
  includedPrefix: "Included as part of Telemko",
  supportHighlight:
    "Supported by 24/7 customer service and lifetime product assistance",
  workflowHighlight:
    "Configured around your fleet's unique operational workflow",
} as const;

export type ProductFeaturePageContent = typeof PRODUCT_FEATURE_PAGE_CONTENT;
