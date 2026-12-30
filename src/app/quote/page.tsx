import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { QuoteSection } from "@/components/QuoteSection";
import { Footer } from "@/components/Footer";
import { QUOTE_CONTENT } from "@/content/quote";

export const metadata: Metadata = {
  title: "Get a Quote — Telemko | Monitoring Assets",
  description:
    "Request a tailored quote for European GPS tracking devices, accessories, and TelemkoTrack fleet monitoring software.",
};

export default function QuotePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          title={QUOTE_CONTENT.pageHeroTitle}
          description={QUOTE_CONTENT.pageHeroDescription}
          image={QUOTE_CONTENT.heroImage}
          imageAlt={QUOTE_CONTENT.heroImageAlt}
        />
        <QuoteSection />
      </main>
      <Footer />
    </div>
  );
}
