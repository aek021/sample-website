// Policy page layout content: the closing call-to-action on every policy page.

export const POLICY_PAGE_LAYOUT_CONTENT = {
  backToHomeLabel: "← Back to Home",
  contactCtaLabel: "Contact us with questions",
} as const;

export type PolicyPageLayoutContent = typeof POLICY_PAGE_LAYOUT_CONTENT;
