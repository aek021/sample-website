// Solutions content: the 4 core Telemko fleet solutions and their detail pages.

export interface SolutionItem {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  longDescription: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const SOLUTIONS_SECTION_CONTENT = {
  id: "solutions",
  eyebrow: "Solutions",
  heading: "Complete control across vehicles, fuel, drivers, and cargo.",
  ctaLabel: "Read more",
} as const;

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    slug: "fleet-control",
    eyebrow: "Telemko Solution · Fleet",
    title: "Fleet Monitoring and Control",
    description:
      "Real-time information on vehicle, driver and cargo enables transport owners to make better decisions that contribute to business growth and success.",
    longDescription:
      "Monitor every vehicle in real time from one central dashboard. With live location tracking, trip history, route management, and instant alerts, fleet owners gain full operational clarity to lower expenses and grow their transport business.",
    ctaLabel: "Read more",
    image: "/images/record.jpg",
    imageAlt: "Fleet specialist monitoring real-time vehicle tracking data on a tablet",
    highlights: [
      "Live GPS/GLONASS vehicle tracking with full trip replay",
      "Route scheduling, geofence zones, and arrival notifications",
      "Driver grouping, messaging, and performance summaries",
      "Automated KPI reports to improve utilization and cut waste",
    ],
    specs: [
      { label: "Tracking", value: "Real-time GPS & GLONASS" },
      { label: "Platform", value: "TelemkoTrack" },
      { label: "Uptime", value: "99.9% server uptime" },
      { label: "Support", value: "24/7 lifetime support" },
    ],
  },
  {
    slug: "fuel-control",
    eyebrow: "Telemko Solution · Fuel",
    title: "Fuel Monitoring and Control",
    description: "Monitor your fuel tank and prevent fuel theft.",
    longDescription:
      "Rising fuel costs make accurate tank visibility essential. Telemko combines precision fuel sensors with live and historical telemetry so transport operators can verify every refill, detect sudden drops immediately, and eliminate fuel theft.",
    ctaLabel: "Read more",
    image: "/images/mobil.jpg",
    imageAlt: "Pouring automotive fluid representing real-time fuel tank monitoring",
    highlights: [
      "Real-time fuel level tracking across vehicle tanks",
      "Instant alerts for sudden fuel drops and unauthorized siphoning",
      "Verified refill volume and time-stamped location logs",
      "Actual fuel consumption rates per trip, route, or vehicle",
    ],
    specs: [
      { label: "Detection", value: "Theft & refill alerts" },
      { label: "Analytics", value: "Live & historical logs" },
      { label: "Hardware", value: "EU-grade sensors" },
      { label: "Goal", value: "Lower fuel expense" },
    ],
  },
  {
    slug: "eco-drive",
    eyebrow: "Telemko Solution · Drivers",
    title: "Eco Drive",
    description:
      "Bad driving habits affect the vehicle causing financial loss. Monitor and improve your drivers.",
    longDescription:
      "Harsh acceleration, sudden braking, speeding, and excessive idling waste fuel and accelerate vehicle wear. Eco Drive automatically evaluates driving style so you can coach drivers, improve road safety, and reduce maintenance expenses.",
    ctaLabel: "Read more",
    image: "/images/toyota-owner-benefit-masthead-m2.webp",
    imageAlt: "Technician inspecting a fleet vehicle maintained with Eco Drive insights",
    highlights: [
      "Automatic driver scoring based on real driving behavior",
      "Tracks harsh braking, rapid acceleration, and overspeeding",
      "Highlights excessive engine idling and wasted fuel",
      "Extends brake, tire, and drivetrain maintenance intervals",
    ],
    specs: [
      { label: "Scoring", value: "Automated driver ratings" },
      { label: "Benefits", value: "Safer driving & lower wear" },
      { label: "Reporting", value: "Per-driver KPI summaries" },
      { label: "Platform", value: "TelemkoTrack integrated" },
    ],
  },
  {
    slug: "cargo-security",
    eyebrow: "Telemko Solution · Security",
    title: "Vehicle and Cargo Security",
    description:
      "Improve the security of your vehicle with our vehicle sensors and keep it under watch.",
    longDescription:
      "Protect high-value vehicles, trailers, and sensitive cargo around the clock. Telemko links industrial door switches, ignition inputs, tamper alarms, and geofence rules directly to your live monitoring portal for immediate security visibility.",
    ctaLabel: "Read more",
    image:
      "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
    imageAlt: "Technician inspecting vehicle engine and security sensor connections",
    highlights: [
      "Digital door, compartment, and cargo sensor monitoring",
      "Instant alerts on power disconnect or hardware tampering",
      "Remote engine blocking support on compatible trackers",
      "Geofence protection for depots, rest stops, and delivery hubs",
    ],
    specs: [
      { label: "Sensors", value: "Door, ignition & tamper" },
      { label: "Anti-Theft", value: "Engine block capable" },
      { label: "Alerts", value: "Instant notifications" },
      { label: "Build Quality", value: "99.8% EU hardware" },
    ],
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS_DATA.find((item) => item.slug === slug);
}
