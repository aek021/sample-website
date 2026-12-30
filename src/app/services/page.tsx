import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ServicesCardGrid } from "@/components/ServicesCardGrid";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { SERVICES_PAGE } from "@/content/servicesPage";

export const metadata: Metadata = SERVICES_PAGE.metadata;

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...SERVICES_PAGE.hero} />
        <ServicesCardGrid />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
