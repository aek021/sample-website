// components/ProductsSection.tsx content: every user-visible string moved out of the markup.

export const PRODUCTS_SECTION_CONTENT = {
  eyebrow: "Products",
  heading: "Hardware, Software & Accessories built to work together.",
  ourProductsTitle: "Our Products",
  viewAllHref: "/products",
  viewAllLabel: "Explore all products →",
} as const;

export type ProductsSectionContent = typeof PRODUCTS_SECTION_CONTENT;
