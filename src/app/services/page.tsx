import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ServicesCardGrid } from "@/components/ServicesCardGrid";
import { SolutionsSection } from "@/components/SolutionsSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { SERVICES_PAGE } from "@/content/servicesPage";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";

export const metadata: Metadata = SERVICES_PAGE.metadata;

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...SERVICES_PAGE.hero} />
        <ServicesCardGrid />
        <SolutionsSection surface="white" />
        <WhyChooseUsSection />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
