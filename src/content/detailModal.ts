// components/DetailModal.tsx content: every user-visible string moved out of the markup.

export const DETAIL_MODAL_CONTENT = {
  closeDetails: "Close details",
  keyDetails: "Key Details",
  overview: "Overview",
  previousItem: "Previous item",
  nextItem: "Next item",
} as const;

export type DETAIL_MODALContent = typeof DETAIL_MODAL_CONTENT;

export const DETAIL_MODAL_DEFAULTS = {
  defaultCtaHref: "/contact#contact",
  defaultCtaLabel: "Contact us",
} as const;