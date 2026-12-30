import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { AboutSection } from "@/components/AboutSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { ABOUT_PAGE } from "@/content/aboutPage";

export const metadata: Metadata = ABOUT_PAGE.metadata;

export default function AboutPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...ABOUT_PAGE.hero} />
        <AboutSection compactTop />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
