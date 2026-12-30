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
  copyright: "\u00a9 2026 Telemko \u2014 Monitoring Assets. All Rights Reserved.",
  privacyLabel: "Privacy Policy",
  termsLabel: "Terms of Service",
  cookieLabel: "Cookie Policy",
};

export const FOOTER_LABELS = {
  brandHomeAriaLabel: "Telemko home",
} as const;