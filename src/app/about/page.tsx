import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { AboutSection } from "@/components/AboutSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "About Us — Telemko | Monitoring Assets",
  description:
    "Learn about Telemko's dedication to exceptional quality GPS tracking products, European engineering standards, and customer service.",
};

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          title="Redefine Logistics"
          description="Telemko is a telematics-based company delivering GPS tracking, real-time vehicle monitoring, and exceptional customer service."
          image="/images/customer satisfaction.jpg"
          imageAlt="Telemko service specialist consulting with a fleet customer"
        />
        <AboutSection compactTop />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
