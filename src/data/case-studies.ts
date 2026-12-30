export type CaseStudyCategory =
  | "Fleet Control"
  | "Fuel Monitoring"
  | "Cargo Security"
  | "Hardware & Software";

export const CASE_STUDY_CATEGORIES: ("All" | CaseStudyCategory)[] = [
  "All",
  "Fleet Control",
  "Fuel Monitoring",
  "Cargo Security",
  "Hardware & Software",
];

export interface CaseStudy {
  slug: string;
  title: string;
  category: CaseStudyCategory;
  client: string;
  industry: string;
  fleetSize: string;
  description: string;
  challenge: string;
  solution: string;
  results: {
    value: string;
    label: string;
  }[];
  image: string;
  imageAlt: string;
  useEnhancedFilter?: boolean;
}

export const CASE_STUDIES_DATA: CaseStudy[] = [
  {
    slug: "long-haul-fuel-theft-prevention",
    title: "Long-Haul Fuel Theft Prevention",
    category: "Fuel Monitoring",
    client: "Regional Freight Carrier",
    industry: "Logistics & Transport",
    fleetSize: "120 Heavy Trucks",
    description:
      "Continuous tank-level telemetry eliminated unauthorized siphoning and verified every refill across cross-country highway routes.",
    challenge:
      "Rising fuel expenses and unexplained overnight tank drops across long-distance routes were eroding operating margins. Manual logbooks could not pinpoint when or where fuel losses occurred.",
    solution:
      "Telemko deployed European-engineered GPS/GLONASS terminals paired with high-precision fuel sensors and automated drop alerts tailored inside the client's monitoring dashboard.",
    results: [
      { value: "28%", label: "Reduction in fuel loss" },
      { value: "100%", label: "Verified refill auditing" },
      { value: "99.9%", label: "Server alert uptime" },
    ],
    image: "/images/mobil.jpg",
    imageAlt: "Automotive fuel and fluid monitoring on a commercial fleet vehicle",
  },
  {
    slug: "real-time-fleet-dispatch-routing",
    title: "Real-Time Fleet Dispatch & Routing",
    category: "Fleet Control",
    client: "National Distribution Network",
    industry: "Supply Chain & Distribution",
    fleetSize: "85 Delivery Vans",
    description:
      "Live vehicle tracking, route replay, and automated arrival alerts gave dispatchers complete control over daily deliveries.",
    challenge:
      "Dispatch teams relied on frequent phone calls to locate drivers, causing delayed ETAs, unscheduled stops, and inefficient route overlap across busy city corridors.",
    solution:
      "We equipped the fleet with compact 12/24V terminals and a customer-adjustable web platform delivering live map updates, geofenced hub notifications, and daily trip summaries.",
    results: [
      { value: "34%", label: "Faster dispatch response" },
      { value: "19%", label: "Fewer empty kilometers" },
      { value: "24/7", label: "Live fleet visibility" },
    ],
    image: "/images/record.jpg",
    imageAlt: "Fleet technician reviewing live vehicle tracking data on a tablet",
  },
  {
    slug: "tamper-proof-cargo-door-monitoring",
    title: "Tamper-Proof Cargo & Door Monitoring",
    category: "Cargo Security",
    client: "Cold-Chain & High-Value Transport",
    industry: "Cargo & Warehousing",
    fleetSize: "60 Refrigerated Trailers",
    description:
      "Digital door switches and geofence rules protected sensitive cargo from unauthorized openings between depot and destination.",
    challenge:
      "High-value shipments faced security risks during rest stops and overnight staging, with no real-time proof of whether trailer doors were opened outside authorized hubs.",
    solution:
      "Trained Telemko technicians installed rugged digital door sensors tied to GPS terminal I/O inputs, triggering instant alerts whenever doors opened outside approved delivery zones.",
    results: [
      { value: "Zero", label: "Unreported door breaches" },
      { value: "< 5s", label: "Instant alert delivery" },
      { value: "99.8%", label: "Hardware reliability" },
    ],
    image: "/images/toyota-owner-benefit-masthead-m2.webp",
    imageAlt: "Technician inspecting a white fleet sedan in a service bay",
  },
  {
    slug: "eu-standard-hardware-fleet-rollout",
    title: "EU-Standard Hardware Fleet Rollout",
    category: "Hardware & Software",
    client: "Intercity Bus Operator",
    industry: "Passenger Transport",
    fleetSize: "150 Commercial Buses",
    description:
      "Standardized European GPS/GLONASS/GSM hardware delivered uninterrupted tracking and clean installation across mixed vehicle models.",
    challenge:
      "Frequent failures from low-grade tracking units left buses offline mid-route and created high replacement and maintenance overhead for the operator.",
    solution:
      "Telemko replaced legacy devices with CE and E26 certified Ruptela FM-Eco4 terminals installed with color-coded industrial wiring harnesses and lifetime product support.",
    results: [
      { value: "99.8%", label: "Verified build quality" },
      { value: "62%", label: "Lower device downtime" },
      { value: "100%", label: "Fleet standardization" },
    ],
    image: "/images/images.jpg",
    imageAlt: "Multi-vehicle commercial workshop showcasing standardized fleet hardware rollout",
  },
  {
    slug: "driver-safety-maintenance-savings",
    title: "Driver Behavior & Maintenance Savings",
    category: "Fleet Control",
    client: "Construction Equipment Group",
    industry: "Heavy Machinery",
    fleetSize: "95 Service Vehicles",
    description:
      "Tracking harsh braking, excessive idling, and engine hours lowered wear-and-tear costs and extended service intervals.",
    challenge:
      "Aggressive driving habits and long idle times inflated brake, tire, and fuel expenses while making preventive maintenance schedules difficult to enforce.",
    solution:
      "Our team configured custom eco-drive thresholds, idle reports, and automated service reminders so managers could coach drivers proactively before breakdowns occurred.",
    results: [
      { value: "22%", label: "Lower maintenance cost" },
      { value: "31%", label: "Less idle engine time" },
      { value: "24/7", label: "Technical support" },
    ],
    image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
    imageAlt: "Technician performing preventive maintenance on a fleet vehicle engine",
  },
  {
    slug: "custom-telemetry-portal-integration",
    title: "Custom Telemetry Portal Integration",
    category: "Hardware & Software",
    client: "Enterprise Industrial Fleet",
    industry: "Manufacturing & Field Service",
    fleetSize: "210 Mixed Assets",
    description:
      "Tailored monitoring dashboards unified ignition data, analog sensor feeds, and automated executive reports into one platform.",
    challenge:
      "Management struggled with fragmented tracking logs across vehicles and field generators, needing consolidated utilization reports built for internal workflows.",
    solution:
      "Telemko delivered custom software views connected to each vehicle's DIN/AIN telemetry inputs, providing automated scheduled reporting and role-based fleet visibility.",
    results: [
      { value: "3×", label: "Faster monthly reporting" },
      { value: "99.9%", label: "Platform uptime" },
      { value: "100%", label: "Workflow customization" },
    ],
    image: "/images/digitalized.jpg",
    imageAlt: "Technician configuring diagnostic telemetry software on a laptop",
  },
];

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES_DATA.find((item) => item.slug === slug);
}
