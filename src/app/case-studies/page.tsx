import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { CaseStudiesGrid } from "@/components/CaseStudiesGrid";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Case Studies — Telemko | Monitoring Assets",
  description:
    "Explore how transport operators and enterprise fleets use Telemko GPS hardware and custom software to control fuel, cargo, and daily operations.",
};

export default function CaseStudiesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          title="Case Studies"
          description="Real fleet deployments showing how Telemko hardware, sensors, and custom software help transport businesses cut losses and stay in control."
          image="/images/record.jpg"
          imageAlt="Fleet technician reviewing vehicle tracking case study data on a tablet"
        />
        <CaseStudiesGrid />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
