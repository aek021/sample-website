// app/products/[slug]/page.tsx content: every user-visible string moved out of the markup.

export const PRODUCT_DETAIL_PAGE_CONTENT = {
  products: "/products",
  backToProducts: "← Back to Products",
  keyFeatures: "Key Features",
} as const;

export type PRODUCT_DETAIL_PAGEContent = typeof PRODUCT_DETAIL_PAGE_CONTENT;
