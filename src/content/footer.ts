// Footer content: brand blurb and the link labels used in every footer column.

export interface FooterContent {
  description: string;
  tagline: string;
  productsHeading: string;
  servicesHeading: string;
  companyHeading: string;
  aboutUsLabel: string;
  loginLabel: string;
  contactLabel: string;
  quoteLabel: string;
  copyright: string;
  privacyLabel: string;
  termsLabel: string;
  cookieLabel: string;
}

export const FOOTER_CONTENT: FooterContent = {
  description:
    "We offer a complete transport management solution\u2014European GPS hardware, TelemkoTrack software, and lifetime support.",
  tagline: "99.8% Hardware · 99.9% Uptime",
  productsHeading: "Products",
  servicesHeading: "Services",
  companyHeading: "Company",
  aboutUsLabel: "About us",
  loginLabel: "Log in",
  contactLabel: "Contact",
  quoteLabel: "Get a Quote",
  copyright: "\u00a9 2026 Telemko \u2014 Monitoring Assets. All Rights Reserved.",
  privacyLabel: "Privacy Policy",
  termsLabel: "Terms of Service",
  cookieLabel: "Cookie Policy",
};

export interface SocialLinkItem {
  id: "facebook" | "instagram" | "linkedin" | "youtube";
  label: string;
  href: string;
}

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: "facebook",
    label: "Facebook",
    href: "https://www.facebook.com/telemko",
  },
  {
    id: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/telemko",
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/telemko",
  },
  {
    id: "youtube",
    label: "YouTube",
    href: "https://www.youtube.com/results?search_query=Telemko",
  },
];

export const FOOTER_LABELS = {
  brandHomeAriaLabel: "Telemko home",
  socialNavAriaLabel: "Social media links",
} as const;