import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";
import { COOKIE_POLICY_PAGE } from "@/content/cookiePolicy";

export const metadata: Metadata = COOKIE_POLICY_PAGE.metadata;

export default function CookiePolicyPage() {
  return (
    <PolicyPageLayout
      title={COOKIE_POLICY_PAGE.title}
      subtitle={COOKIE_POLICY_PAGE.subtitle}
      lastUpdated={COOKIE_POLICY_PAGE.lastUpdated}
      sections={COOKIE_POLICY_PAGE.sections}
    />
  );
}
