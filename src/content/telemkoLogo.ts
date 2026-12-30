// components/TelemkoLogo.tsx content: every user-visible string moved out of the markup.

export const TELEMKO_LOGO_CONTENT = {
  telemko: "Telemko",
  monitoringAssets: "Monitoring Assets",
} as const;

export type TELEMKO_LOGOContent = typeof TELEMKO_LOGO_CONTENT;
