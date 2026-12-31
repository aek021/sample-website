// components/TelemkoLogo.tsx content: every user-visible string moved out of the markup.

export const TELEMKO_LOGO_CONTENT = {
  brandName: "Telemko",
  tagline: "Monitoring Assets",
} as const;

export type TelemkoLogoContent = typeof TELEMKO_LOGO_CONTENT;
