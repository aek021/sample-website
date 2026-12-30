import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CONTACT_PAGE } from "@/content/contactPage";

export const metadata: Metadata = CONTACT_PAGE.metadata;

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...CONTACT_PAGE.hero} />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
