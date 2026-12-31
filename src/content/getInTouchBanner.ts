// components/GetInTouchBanner.tsx content: every user-visible string moved out of the markup.

export const GET_IN_TOUCH_BANNER_CONTENT = {
  ariaLabel: "Get in touch",
  backgroundImage: "/images/images.jpg",
  emailHref: "mailto:info@telemko.com",
  emailLabel: "info@telemko.com",
  phoneHref: "tel:+9779876543210",
  phoneLabel: "+977 9876543210",
} as const;

export type GetInTouchBannerContent = typeof GET_IN_TOUCH_BANNER_CONTENT;

export const GET_IN_TOUCH_BANNER_DEFAULTS = {
  eyebrow: "Get in Touch",
  title: "Have questions about your fleet or tracking needs?",
  description:
    "Reach out to our specialists for European GPS hardware details, tailored software setup, installation scheduling, or 24/7 support.",
  buttonLabel: "Get in Touch",
  buttonHref: "/contact#contact",
} as const;
