import type { Metadata } from "next";
import { PolicyPageLayout } from "@/components/PolicyPageLayout";
import { TERMS_OF_SERVICE_PAGE } from "@/content/termsOfService";

export const metadata: Metadata = TERMS_OF_SERVICE_PAGE.metadata;

export default function TermsOfServicePage() {
  return (
    <PolicyPageLayout
      title={TERMS_OF_SERVICE_PAGE.title}
      subtitle={TERMS_OF_SERVICE_PAGE.subtitle}
      lastUpdated={TERMS_OF_SERVICE_PAGE.lastUpdated}
      sections={TERMS_OF_SERVICE_PAGE.sections}
    />
  );
}
