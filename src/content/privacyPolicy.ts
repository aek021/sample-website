// Privacy Policy page content: search metadata, page header and every section.

import type { Metadata } from "next";
import type { PolicySection } from "@/components/PolicyPageLayout";

export interface PolicyPageContent {
  metadata: Metadata;
  title: string;
  subtitle: string;
  lastUpdated: string;
  sections: PolicySection[];
}

export const PRIVACY_POLICY_PAGE: PolicyPageContent = {
  metadata: {
    title: "Privacy Policy — Telemko | Monitoring Assets",
    description:
      "How Telemko collects, uses, stores, and protects your personal and vehicle telematics data.",
  },
  title: "Privacy Policy",
  subtitle:
    "Clear information about how Telemko protects your contact information, account credentials, and fleet telematics data.",
  lastUpdated: "December 2026",
  sections: [
  {
    heading: "1. Introduction",
    paragraphs: [
      "Telemko ('we', 'our', 'us') is committed to respecting and protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard information when you visit our website or use our GPS tracking hardware, accessories, and TelemkoTrack software platform.",
    ],
  },
  {
    heading: "2. Information We Collect",
    paragraphs: [
      "Depending on how you interact with Telemko, we may collect the following categories of information:",
    ],
    bullets: [
      "Contact details submitted via forms or email, such as your name, email address, phone number, and message content.",
      "Account credentials and administrative details for authorized TelemkoTrack portal users.",
      "Vehicle and telematics data transmitted by installed GPS hardware, including coordinates, speed, trip history, fuel status, ignition events, and sensor inputs.",
      "Basic technical and usage data such as browser type, device information, and site interaction logs.",
    ],
  },
  {
    heading: "3. How We Use Your Information",
    paragraphs: [
      "We use collected information strictly to deliver reliable transport management solutions and responsive customer support:",
    ],
    bullets: [
      "Providing real-time GPS tracking, alerts, analytics, and automated reporting inside TelemkoTrack.",
      "Responding to inquiries, scheduling professional vehicle installations, and delivering lifetime product support.",
      "Maintaining platform security, diagnosing technical issues, and supporting 99.9% server uptime.",
      "Complying with applicable legal, regulatory, and safety obligations.",
    ],
  },
  {
    heading: "4. Data Security & Retention",
    paragraphs: [
      "All telematics communications and portal sessions are protected using industry-standard security practices and encrypted transmission channels. We retain fleet and contact data only for as long as necessary to fulfill the services requested or comply with legal requirements.",
    ],
  },
  {
    heading: "5. Sharing of Information",
    paragraphs: [
      "We do not sell your personal or fleet data to third parties. Information may only be shared with trusted infrastructure or connectivity providers strictly needed to operate our services, or when required by law.",
    ],
  },
  {
    heading: "6. Your Rights & Contact",
    paragraphs: [
      "You may request access to, correction of, or deletion of your personal contact details at any time by contacting our team at info@telemko.com.",
    ],
  },
],
};
