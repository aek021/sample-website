// Terms of Service page content: search metadata, page header and every section.

import type { Metadata } from "next";
import type { PolicySection } from "@/components/PolicyPageLayout";

export interface PolicyPageContent {
  metadata: Metadata;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export const TERMS_OF_SERVICE_PAGE: PolicyPageContent = {
  metadata: {
    title: "Terms of Service — Telemko | Monitoring Assets",
    description:
      "Terms and conditions governing the use of Telemko's website, GPS hardware, accessories, and TelemkoTrack platform.",
  },
  title: "Terms of Service",
  subtitle:
    "Terms governing the use of Telemko's website, GPS tracking devices, accessories, and TelemkoTrack platform.",
  lastUpdated: "December 2026",
  sections: [
  {
    heading: "1. Acceptance of Terms",
    paragraphs: [
      "By accessing this website or using Telemko products and services—including GPS tracking devices, telemetry accessories, installation services, and the TelemkoTrack platform—you agree to be bound by these Terms of Service.",
    ],
  },
  {
    heading: "2. Products & Services",
    paragraphs: [
      "Telemko provides integrated transport management solutions comprising European-manufactured GPS hardware, cloud-based monitoring software, connectivity, and technical support. Specifications, features, and pricing may be updated as products evolve.",
    ],
  },
  {
    heading: "3. Hardware Installation & Proper Use",
    paragraphs: [
      "To maintain device reliability and warranty eligibility, tracking hardware and sensor accessories should be installed by trained Telemko professionals or authorized technicians.",
    ],
    bullets: [
      "Customers must not tamper with, reverse-engineer, or misuse tracking hardware or firmware.",
      "You are responsible for ensuring vehicle monitoring complies with local labor, privacy, and transport laws.",
      "Unauthorized interference with wiring or power connections may affect tracking accuracy and support coverage.",
    ],
  },
  {
    heading: "4. Account Access & Security",
    paragraphs: [
      "Users granted access to TelemkoTrack are responsible for keeping login credentials confidential and notifying Telemko promptly if unauthorized access is suspected.",
    ],
  },
  {
    heading: "5. Availability & Limitation of Liability",
    paragraphs: [
      "While Telemko maintains redundant infrastructure targeting 99.9% server uptime, temporary interruptions may occur due to mobile carrier outages, satellite visibility, or scheduled maintenance. Telemko is not liable for indirect losses resulting from third-party network disruptions.",
    ],
  },
  {
    heading: "6. Contact & Updates",
    paragraphs: [
      "We may revise these Terms of Service periodically. Continued use of our site or services indicates acceptance of the updated terms. For questions, contact info@telemko.com.",
    ],
  },
],
};
