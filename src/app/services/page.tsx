import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ServicesCardGrid } from "@/components/ServicesCardGrid";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Services — Telemko | Monitoring Assets",
  description:
    "Explore Telemko's European-engineered GPS products, business solutions, professional vehicle installation, and 24/7 fleet support.",
};

export default function ServicesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Services"
          title="Services built to keep your fleet under control."
          description="Quality European products, practical business solutions, trained vehicle installation, and dependable 24/7 customer support."
          image="/images/digitalized.jpg"
          imageAlt="Technician running vehicle diagnostics with laptop"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services" },
          ]}
        />
        <ServicesCardGrid />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
