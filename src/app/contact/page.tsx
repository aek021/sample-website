import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Contact Us — Telemko | Monitoring Assets",
  description:
    "Reach Telemko for sales inquiries, hardware specifications, custom fleet software, installation scheduling, and 24/7 support.",
};

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero
          eyebrow="Contact"
          title="Get in touch with Telemko."
          description="Reach out for product specifications, custom software planning, installation scheduling, or 24/7 customer support."
          image="/images/images (1).jpg"
          imageAlt="Friendly Telemko specialist ready to help your fleet"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Contact" },
          ]}
        />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
