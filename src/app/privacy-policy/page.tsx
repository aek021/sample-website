import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";
import { PRIVACY_POLICY_PAGE } from "@/content/privacyPolicy";

export const metadata: Metadata = PRIVACY_POLICY_PAGE.metadata;

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      title={PRIVACY_POLICY_PAGE.title}
      subtitle={PRIVACY_POLICY_PAGE.subtitle}
      lastUpdated={PRIVACY_POLICY_PAGE.lastUpdated}
      dateLabel={PRIVACY_POLICY_PAGE.dateLabel}
      sections={PRIVACY_POLICY_PAGE.sections}
    />
  );
}
