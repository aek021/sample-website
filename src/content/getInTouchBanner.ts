// components/GetInTouchBanner.tsx content: every user-visible string moved out of the markup.

export const GET_IN_TOUCH_BANNER_CONTENT = {
  getInTouch: "Get in touch",
  imagesImagesJpg: "/images/images.jpg",
  mailtoInfoTelemkoCom: "mailto:info@telemko.com",
  infoTelemkoCom: "info@telemko.com",
  tel9779876543210: "tel:+9779876543210",
  v9779876543210: "+977 9876543210",
} as const;

export type GET_IN_TOUCH_BANNERContent = typeof GET_IN_TOUCH_BANNER_CONTENT;

export const GET_IN_TOUCH_BANNER_DEFAULTS = {
  eyebrow: "Get in Touch",
  title: "Have questions about your fleet or tracking needs?",
  description:
    "Reach out to our specialists for European GPS hardware details, tailored software setup, installation scheduling, or 24/7 support.",
  buttonLabel: "Get in Touch",
  buttonHref: "/contact#contact",
} as const;
