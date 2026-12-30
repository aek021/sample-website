// app/products/[slug]/[feature]/page.tsx content: every user-visible string moved out of the markup.

export const PRODUCT_FEATURE_PAGE_CONTENT = {
  contactContact: "/quote#quote",
  requestQuote: "Get a Quote",
} as const;

export type PRODUCT_FEATURE_PAGEContent = typeof PRODUCT_FEATURE_PAGE_CONTENT;
