// Contact section content: the copy beside the form, the details list and every form label.

export interface ContactFormContent {
  nameLabel: string;
  namePlaceholder: string;
  emailLabel: string;
  emailPlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submitLabel: string;
}

export interface ContactContent {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  salesLabel: string;
  email: string;
  standardLabel: string;
  standardValue: string;
  thankYou: string;
  thankYouBodyBefore: string;
  thankYouBodyJoin: string;
  thankYouBodyAfter: string;
  sendAnother: string;
  form: ContactFormContent;
}

export const CONTACT_CONTENT: ContactContent = {
  id: "contact",
  eyebrow: "Contact",
  heading: "Get full specifications & pricing for your fleet.",
  description:
    "Speak directly with a Telemko specialist about European GPS trackers, installation wiring kits, and real-time asset monitoring deployments.",
  salesLabel: "Sales & Support",
  email: "info@telemko.com",
  standardLabel: "Hardware Standard",
  standardValue: "Made in Europe · GPS / GLONASS / GSM",
  thankYou: "Thank you",
  thankYouBodyBefore: "We received your message and will follow up at",
  thankYouBodyJoin: "or",
  thankYouBodyAfter: "shortly.",
  sendAnother: "Send another inquiry",
  form: {
    nameLabel: "Name",
    namePlaceholder: "Alex Carter",
    emailLabel: "Email",
    emailPlaceholder: "you@company.com",
    phoneLabel: "Phone Number",
    phonePlaceholder: "+977 9876543210",
    messageLabel: "Message",
    messagePlaceholder: "Write your message...",
    submitLabel: "Send inquiry",
  },
};

export const CONTACT_IMAGES = {
  backgroundImage: "/images/images.jpg",
} as const;