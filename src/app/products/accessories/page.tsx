import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { HardwareShowcase } from "@/components/HardwareShowcase";
import { AccessoriesShowcase } from "@/components/AccessoriesShowcase";
import { GetInTouchBanner } from "@/components/GetInTouchBanner";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Hardware & Accessories — Telemko Products",
  description:
    "Telemko European GPS tracking hardware and fleet accessories including RFID driver ID readers, fuel sensors, door sensors, temperature sensors, and ignition blocking relays.",
};

export default function AccessoriesPage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HardwareShowcase />
        <AccessoriesShowcase />
        <GetInTouchBanner />
      </main>
      <Footer />
    </div>
  );
}
