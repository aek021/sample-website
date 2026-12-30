// Get a Quote form & page content.

export const QUOTE_CONTENT = {
  id: "quote",
  eyebrow: "Get a Quote",
  heading: "Request pricing for your fleet devices.",
  description:
    "Tell us which GPS tracker or monitoring solution you need and how many vehicles you want to equip. Our team will send a tailored quote promptly.",
  pageHeroTitle: "Get a Quote",
  pageHeroDescription:
    "Fast, tailored pricing for European GPS trackers, telemetry accessories, and TelemkoTrack software deployments.",
  heroImage: "/images/thumb.jpg",
  heroImageAlt: "Automotive hardware inspection for fleet tracking installation",
  backgroundImage: "/images/images.jpg",
  deviceSuggestions: [
    "Ruptela FM-Pro4",
    "Ruptela FM-Eco4+ S",
    "Teltonika FMB920",
    "Teltonika FMB125",
    "Teltonika FMB010",
    "TelemkoTrack Software",
    "Fuel Monitoring Accessories",
    "Cargo & Door Security Sensors",
  ],
  form: {
    fullNameLabel: "Full Name",
    fullNamePlaceholder: "Enter your full name",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    phoneLabel: "Phone",
    phonePlaceholder: "+977 9876543210",
    deviceNameLabel: "Device Name",
    deviceNamePlaceholder: "e.g. Ruptela FM-Pro4",
    quantityLabel: "Quantity",
    quantityPlaceholder: "e.g. 10",
    messageLabel: "Your Message",
    messagePlaceholder: "Your Message...",
    submitLabel: "Send",
  },
  successTitle: "Quote Request Sent",
  successBody:
    "Thank you for reaching out. Our sales team will review your request and send pricing shortly.",
  sendAnotherLabel: "Request another quote",
} as const;
