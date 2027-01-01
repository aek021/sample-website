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

export interface ContactPhone {
  label: string;
  href: string;
}

export interface ContactContent {
  id: string;
  eyebrow: string;
  heading: string;
  description: string;
  addressLabel: string;
  phoneLabel: string;
  phones: ContactPhone[];
  emailLabel: string;
  email: string;
  officeLabel: string;
  officeAddress: string;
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
  addressLabel: "Address",
  phoneLabel: "Phone",
  phones: [
    { label: "+977-9800955072", href: "tel:+9779800955072" },
    { label: "+977-9845027181", href: "tel:+9779845027181" },
  ],
  emailLabel: "Email",
  email: "info@telemko.com",
  officeLabel: "Office",
  officeAddress: "Hetauda - 10, Ram Mandir Road, Nepal 44107.",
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