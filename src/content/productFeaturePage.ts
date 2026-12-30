// app/products/[slug]/[feature]/page.tsx content: every user-visible string moved out of the markup.

export const PRODUCT_FEATURE_PAGE_CONTENT = {
  contactContact: "/contact#contact",
  requestQuote: "Request quote",
} as const;

export type PRODUCT_FEATURE_PAGEContent = typeof PRODUCT_FEATURE_PAGE_CONTENT;
