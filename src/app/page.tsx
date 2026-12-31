import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { SplitHighlight } from "@/components/SplitHighlight";
import { ServicesSection } from "@/components/ServicesSection";
import { SolutionsSection } from "@/components/SolutionsSection";
import { ProductsSection } from "@/components/ProductsSection";
import { WhyChooseUsSection } from "@/components/WhyChooseUsSection";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <SplitHighlight />
        <ServicesSection />
        <SolutionsSection surface="muted" />
        <ProductsSection surface="white" />
        <WhyChooseUsSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
