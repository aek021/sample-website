// components/ProductsSection.tsx content: every user-visible string moved out of the markup.

export const PRODUCTS_SECTION_CONTENT = {
  products: "Products",
  hardwareSoftwareAccessoriesBuiltTo: "Hardware, Software & Accessories built to work together.",
  products2: "/products",
  exploreAllProducts: "Explore all products →",
} as const;

export type PRODUCTS_SECTIONContent = typeof PRODUCTS_SECTION_CONTENT;
