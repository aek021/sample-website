import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { SolutionsSection } from "@/components/SolutionsSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { SOLUTIONS_PAGE } from "@/content/solutionsPage";

export const metadata: Metadata = SOLUTIONS_PAGE.metadata;

export default function SolutionsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...SOLUTIONS_PAGE.hero} />
        <SolutionsSection surface="muted" />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
