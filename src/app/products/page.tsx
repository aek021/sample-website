import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ProductsSection } from "@/components/ProductsSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Products — Telemko | Hardware, Software & Accessories",
  description:
    "Discover Telemko's European-manufactured GPS hardware, proactive fleet monitoring software, and telemetry accessories.",
};

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Products"
          title="Hardware, Software & Accessories."
          description="Best quality GPS trackers made in Europe, paired with customer-adjustable monitoring software and scalable telemetry accessories."
          image="/images/thumb.jpg"
          imageAlt="Precision automotive hardware inspection and tools"
          useEnhancedFilter
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Products" },
          ]}
        />
        <ProductsSection surface="muted" showHeader={false} />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
