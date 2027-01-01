import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { PageHero } from "@/components/PageHero";
import { ProductsSection } from "@/components/ProductsSection";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";
import { PRODUCTS_PAGE } from "@/content/productsPage";
import { PRODUCTS_SECTION_CONTENT } from "@/content/productsSection";

export const metadata: Metadata = PRODUCTS_PAGE.metadata;

export default function ProductsPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <PageHero {...PRODUCTS_PAGE.hero} />
        <ProductsSection
          surface="muted"
          showHeader={false}
          sectionTitle={PRODUCTS_SECTION_CONTENT.ourProductsTitle}
        />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
