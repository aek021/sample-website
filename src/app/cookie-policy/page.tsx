import type { Metadata } from "next";
import {
  PolicyPageLayout,
  type PolicySection,
} from "@/components/PolicyPageLayout";

export const metadata: Metadata = {
  title: "Cookie Policy — Telemko | Monitoring Assets",
  description:
    "How Telemko uses cookies and similar technologies to improve website usability and performance.",
};

const SECTIONS: PolicySection[] = [
  {
    heading: "1. What Are Cookies?",
    paragraphs: [
      "Cookies are small text files stored on your browser or device when you visit a website. They help websites remember preferences, keep navigation smooth, and understand general site performance.",
    ],
  },
  {
    heading: "2. Types of Cookies We Use",
    paragraphs: [
      "Telemko uses a minimal set of cookies designed to keep our website fast, secure, and user-friendly:",
    ],
    bullets: [
      "Essential Cookies: Required for core website navigation, form submissions, and secure session handling.",
      "Preference Cookies: Remember display or interface choices so returning visits feel consistent.",
      "Performance Cookies: Help us understand which pages are most helpful so we can improve site clarity and speed.",
    ],
  },
  {
    heading: "3. Managing Cookie Preferences",
    paragraphs: [
      "You can view, block, or delete cookies directly through your browser settings at any time. Please note that disabling essential cookies may affect certain features or interactive components on the site.",
    ],
  },
  {
    heading: "4. Third-Party Services",
    paragraphs: [
      "Some embedded tools or external links referenced on our website may set their own cookies in accordance with their respective privacy policies. Telemko does not use cookies to sell personal advertising profiles.",
    ],
  },
  {
    heading: "5. Questions",
    paragraphs: [
      "If you have any questions about our use of cookies or site technologies, please reach out to us at info@telemko.com.",
    ],
  },
];

export default function CookiePolicyPage() {
  return (
    <PolicyPageLayout
      title="Cookie Policy"
      subtitle="Learn how Telemko uses cookies to deliver a fast, secure, and reliable browsing experience."
      lastUpdated="December 2026"
      sections={SECTIONS}
    />
  );
}
