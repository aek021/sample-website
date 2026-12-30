// Why Choose Us section content: the six strength slides and the section labels.

import type { DetailModalItem } from "@/components/DetailModal";

export const WHY_CHOOSE_US_HEADING = "Why Choose Us?";
export const WHY_CHOOSE_US_CTA_LABEL = "Know more";

export interface StrengthSlide extends DetailModalItem {
  shortTitle: string;
  metric?: string;
}

export const STRENGTHS: StrengthSlide[] = [
  {
    id: "custom-software",
    shortTitle: "Custom Software",
    eyebrow: "Why Choose Telemko",
    title: "Custom Software",
    description:
      "Custom software to fulfill each client’s unique need—tailored dashboards, alerts, and reporting built around your transport business.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician running tailored diagnostic software on a fleet vehicle",
    highlights: [
      "Customer-adjustable dashboards built around your operations",
      "Automated KPI, trip expense, and fuel reporting schedules",
      "Custom geofence, route, ignition, and idle alert rules",
      "API integration with your existing ERP and web services",
    ],
    specs: [
      { label: "Platform", value: "TelemkoTrack" },
      { label: "Customization", value: "Client-specific" },
      { label: "Access", value: "Web & mobile friendly" },
      { label: "Integration", value: "REST API available" },
    ],
    ctaLabel: "Discuss your needs",
    ctaHref: "/contact#contact",
  },
  {
    id: "hardware-quality",
    shortTitle: "99.8% Hardware",
    eyebrow: "99.8% Verified Standard",
    title: "99.8% Hardware Quality",
    metric: "99.8%",
    description:
      "99.8% build quality of our hardware. European-manufactured tracking devices engineered for demanding commercial fleet duty.",
    image:
      "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
    imageAlt: "Technical inspection of durable commercial vehicle engine hardware",
    highlights: [
      "Manufactured in Europe (Ruptela & Teltonika lines)",
      "CE & E26 certified for vibration and voltage stability",
      "IP67 rugged options available for harsh environments",
      "Secure 256-bit encrypted vehicle data transmission",
    ],
    specs: [
      { label: "Build Quality", value: "99.8% reliable" },
      { label: "Origin", value: "Made in Europe (EU)" },
      { label: "Power Input", value: "12 / 24V DC" },
      { label: "Positioning", value: "GPS / GLONASS / GSM" },
    ],
    ctaLabel: "Explore hardware",
    ctaHref: "/products/hardware",
  },
  {
    id: "server-uptime",
    shortTitle: "99.9% Uptime",
    eyebrow: "99.9% Verified Standard",
    title: "99.9% Server Uptime",
    metric: "99.9%",
    description:
      "Always-on infrastructure so your vehicles, routes, and high-value assets stay visible whenever you need them.",
    image: "/images/images.jpg",
    imageAlt: "Multiple commercial fleet vehicles inside a modern service bay",
    highlights: [
      "Redundant cloud hosting engineered for 99.9% availability",
      "Continuous real-time GPS updates and historical playback",
      "Reliable instant alerting for fuel drops and door events",
      "Zero disruption during scheduled platform updates",
    ],
    specs: [
      { label: "Availability", value: "99.9% server uptime" },
      { label: "Monitoring", value: "24/7 infrastructure" },
      { label: "Data Retention", value: "Full trip history" },
      { label: "Alerts", value: "Real-time delivery" },
    ],
    ctaLabel: "Explore TelemkoTrack",
    ctaHref: "/products/software",
  },
  {
    id: "proven-track-record",
    shortTitle: "Track Record",
    eyebrow: "Why Choose Telemko",
    title: "A Proven Track Record",
    description:
      "Trusted by fleet managers and transport operators to maximize profit and keep every vehicle under control.",
    image: "/images/record.jpg",
    imageAlt: "Fleet technician reviewing tracking logs on a rugged tablet",
    highlights: [
      "Deployed across trucks, buses, vans, and heavy machinery",
      "Measurable reductions in fuel theft and empty kilometers",
      "Improved driver accountability and on-time deliveries",
      "Long-term partnerships with transport businesses",
    ],
    specs: [
      { label: "Sectors", value: "Logistics & transport" },
      { label: "Fleet Scope", value: "Single to enterprise" },
      { label: "Outcome", value: "Lower operating costs" },
      { label: "Visibility", value: "Complete fleet control" },
    ],
    ctaLabel: "Explore services",
    ctaHref: "/services",
  },
  {
    id: "lifetime-support",
    shortTitle: "Lifetime Support",
    eyebrow: "Why Choose Telemko",
    title: "Life-time Product Support",
    description:
      "Long-term assistance from dedicated technical specialists across installation, configuration, and daily operations.",
    image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
    imageAlt: "Trained professional providing hands-on vehicle hardware support",
    highlights: [
      "Lifetime support for every deployed Telemko hardware unit",
      "Clean installation performed by trained professionals",
      "Step-by-step guidance inside TelemkoTrack for your staff",
      "Proactive troubleshooting and sensor calibration assistance",
    ],
    specs: [
      { label: "Support Term", value: "Lifetime coverage" },
      { label: "Availability", value: "24/7 customer care" },
      { label: "Installation", value: "Trained technicians" },
      { label: "Contact", value: "info@telemko.com" },
    ],
    ctaLabel: "Contact support",
    ctaHref: "/contact#contact",
  },
  {
    id: "satisfaction-guaranteed",
    shortTitle: "Satisfaction",
    eyebrow: "Our Promise",
    title: "Satisfaction Guaranteed",
    description:
      "Dedicated to providing exceptional quality products, hassle-free service, and dependable fleet results you can rely on.",
    image: "/images/customer satisfaction.jpg",
    imageAlt: "Customer reviewing vehicle service results with a Telemko specialist",
    highlights: [
      "Reliability across hardware, connectivity, and software",
      "Exceptional, hassle-free customer service at every step",
      "World-class European quality backed by real results",
      "Focused on lowering expenses and increasing fleet revenue",
    ],
    specs: [
      { label: "Pillar 01", value: "Reliability" },
      { label: "Pillar 02", value: "Customer Service" },
      { label: "Pillar 03", value: "World Class Quality" },
      { label: "Goal", value: "Your fleet success" },
    ],
    ctaLabel: "Get in touch",
    ctaHref: "/contact#contact",
  },
];

export const VISIBLE_DESKTOP = 4;
