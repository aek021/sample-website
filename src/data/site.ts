export interface ProductCapability {
  title: string;
  headline?: string;
  description: string;
  points?: string[];
  image: string;
  imageAlt: string;
  useEnhancedFilter?: boolean;
}

export interface ProductDetail {
  slug: "hardware" | "software" | "accessories";
  id: string;
  name: string;
  headline?: string;
  badge: string;
  tagline: string;
  description: string;
  longDescription: string;
  extraDescription?: string;
  capabilitiesHeading?: string;
  image: string;
  imageAlt: string;
  imageMode: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  specs: string[];
  capabilities: ProductCapability[];
  techSpecs: {
    label: string;
    value: string;
  }[];
}

export const PRODUCTS_DATA: ProductDetail[] = [
  {
    slug: "hardware",
    id: "product-hardware",
    name: "Hardware",
    badge: "99.8% Quality · Made in EU",
    tagline: "99.8% Product quality, Made in EU",
    description:
      "Durable European-manufactured GPS/GLONASS/GSM tracking terminals engineered for commercial fleets, heavy vehicles, and continuous asset monitoring.",
    longDescription:
      "Built in Lithuania (EU) to strict automotive and industrial standards, Telemko tracking terminals deliver dependable positioning, resilient 12/24V power protection, and accurate telemetry across trucks, commercial vans, buses, and heavy equipment.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician configuring European GPS tracking hardware with diagnostic laptop",
    imageMode: "cover",
    specs: ["Made in Lithuania (EU)", "GPS / GLONASS / GSM", "12/24V DC"],
    capabilities: [
      {
        title: "Dual GNSS Accuracy",
        headline: "Reliable positioning on every route",
        description:
          "Combines GPS and GLONASS positioning for fast lock times and dependable coordinates in dense urban and highway corridors.",
        points: [
          "Combines GPS and GLONASS satellites for faster lock times",
          "Dependable coordinates in dense urban and highway corridors",
          "Continuous real-time trip and mileage accuracy",
        ],
        image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
        imageAlt: "Technical vehicle engine inspection for GPS hardware fitment",
      },
      {
        title: "Automotive Certification",
        headline: "European quality built for harsh duty",
        description:
          "Manufactured in Europe with CE and E26 certification to endure vibration, voltage spikes, and daily commercial fleet duty.",
        points: [
          "Manufactured in Europe with 99.8% verified build quality",
          "CE and E26 certified for automotive-grade safety",
          "Resistant to vibration, voltage spikes, and tough climates",
        ],
        image: "/images/images.jpg",
        imageAlt: "Commercial vehicles serviced inside a multi-bay workshop",
      },
      {
        title: "Flexible I/O Support",
        headline: "Connect sensors across your entire vehicle",
        description:
          "Digital inputs, analog channels, and outputs ready for ignition detection, fuel monitoring, and cargo security sensors.",
        points: [
          "DIN1–DIN4 digital inputs and AIN1–AIN2 analog channels",
          "Supports ignition detection, door switches, and fuel probes",
          "Expandable output control for remote blocking and alerts",
        ],
        image: "/images/digitalized.jpg",
        imageAlt: "Technician running vehicle diagnostics with laptop",
      },
      {
        title: "Low Power Architecture",
        headline: "Protects batteries during idle schedules",
        description:
          "Optimized standby power consumption protects vehicle batteries during extended parking or idle schedules.",
        points: [
          "Optimized standby draw for extended vehicle parking",
          "Stable 12/24V DC operation with chassis ground protection",
          "Backup battery alerts on power disconnect or tampering",
        ],
        image: "/images/thumb.jpg",
        imageAlt: "Technician inspecting vehicle engine electronics with wrench",
      },
    ],
    techSpecs: [
      { label: "Origin", value: "Made in Lithuania (EU)" },
      { label: "Build Quality", value: "99.8% verified hardware reliability" },
      { label: "Positioning", value: "GPS / GLONASS / GSM" },
      { label: "Power Input", value: "12 / 24V DC with chassis ground" },
      { label: "I/O Channels", value: "DIN1–DIN4, AIN1–AIN2, OUT" },
      { label: "Compliance", value: "CE · E26 certified" },
    ],
  },
  {
    slug: "software",
    id: "product-software",
    name: "Software",
    headline: "TelemkoTrack",
    badge: "99.9% Server Uptime",
    tagline: "Advanced Real-Time GPS Tracking Platform for Fleet Management",
    description:
      "TelemkoTrack is a real-time GPS tracking transport management system for managing vehicles, fuel status, routes, drivers, and KPIs in one platform.",
    longDescription:
      "TelemkoTrack is a real-time GPS tracking transport management system. It is an easy-to-use, trustworthy, integral and advanced telematics platform for businesses to manage their transport resources.",
    extraDescription:
      "It allows you to keep track of all your vehicle's location, fuel status and many more. Complete control of your vehicle is in your hands. Improve your fleet's efficiency, reduce management cost and save time.",
    capabilitiesHeading: "Platform Capabilities",
    image: "/images/record.jpg",
    imageAlt: "Fleet technician using TelemkoTrack real-time GPS tracking software",
    imageMode: "cover",
    specs: ["Real-Time Tracking", "Fuel Monitoring", "API Integration"],
    capabilities: [
      {
        title: "Vehicle Tracking",
        headline: "Complete live control of every vehicle",
        description:
          "With TelemkoTrack you can check vehicle location and trip history, set routes, send messages to drivers, manage vehicle and driver groups, analyse vehicle and trip parameters and much more!",
        points: [
          "Live vehicle location, trip history, and route planning",
          "Direct driver messaging and grouped fleet organization",
          "Detailed analysis of vehicle and trip parameters",
        ],
        image: "/images/record.jpg",
        imageAlt: "Live vehicle tracking and route history inside TelemkoTrack",
      },
      {
        title: "Fuel Monitoring",
        headline: "Track fuel usage and prevent theft",
        description:
          "Historical and live vehicle data will help you to manage refueling, prevent theft, set real consumption rates, etc.",
        points: [
          "Monitor live and historical fuel levels across every tank",
          "Verify refueling events and prevent unauthorized drains",
          "Set accurate, real-world fuel consumption benchmarks",
        ],
        image: "/images/mobil.jpg",
        imageAlt: "Monitoring vehicle fuel consumption and refueling events",
      },
      {
        title: "Eco Drive",
        headline: "Encourage safer, smarter driving habits",
        description:
          "Eco Drive automatically rates all your drivers based on driving style, wasted fuel and efficiency.",
        points: [
          "Automatic driver scoring based on driving style",
          "Highlights wasted fuel from harsh braking, speeding, and idling",
          "Helps reduce maintenance costs and improve fleet safety",
        ],
        image: "/images/toyota-owner-benefit-masthead-m2.webp",
        imageAlt: "Technician inspecting a fleet sedan in a service bay",
      },
      {
        title: "Reporting and KPIs",
        headline: "Automated summaries ready for decisions",
        description:
          "Telemko's GPS Tracking platform also generates automated reports and KPIs based on your requirements. You can view all your trips, trip expense, fuel reports, etc. in a summarized way.",
        points: [
          "Automated KPI reports tailored to your requirements",
          "Summarized views for trips, expenses, and fuel usage",
          "Clear fleet insights delivered with 99.9% server uptime",
        ],
        image: "/images/customer satisfaction.jpg",
        imageAlt: "Reviewing summarized trip expense and fuel KPI reports",
      },
      {
        title: "Easy to Use",
        headline: "Guided onboarding for every team member",
        description:
          "Our software has a virtual guide that step-by-step shows where users need to click and what to select, to complete their task.",
        points: [
          "Built-in step-by-step virtual guide for daily tasks",
          "Shows users exactly where to click and what to select",
          "Reduces training time for dispatchers and managers",
        ],
        image: "/images/digitalized.jpg",
        imageAlt: "Step-by-step guided diagnostic and fleet platform interface",
      },
      {
        title: "CANbus Reading",
        headline: "Direct insight from the on-board computer",
        description:
          "Detailed data directly from a vehicle’s on-board computer (CANbus) can be viewed and decisions can be taken accordingly.",
        points: [
          "Reads native diagnostic data straight from vehicle CANbus",
          "Gives managers accurate operational parameters in real time",
          "Supports proactive maintenance and efficiency decisions",
        ],
        image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
        imageAlt: "On-board vehicle engine inspection and CANbus diagnostics",
      },
      {
        title: "Tachograph & Time Analysis",
        headline: "Remote downloads and driver time compliance",
        description:
          "Remotely download tachograph unit and driver card data. Manage drivers' work and rest time periods.",
        points: [
          "Remote download of tachograph unit and driver card data",
          "Track and manage driver work and rest time periods",
          "Simplifies fleet compliance without manual vehicle stops",
        ],
        image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
        imageAlt: "Technician servicing connected vehicle systems",
      },
      {
        title: "Connect Your Data",
        headline: "One connected platform with open API",
        description:
          "Our platform will connect your drivers, vehicles, tasks, routes, KPIs and all other data in a single platform. TelemkoTrack also has an API which allows integration with other systems, webservices and platforms.",
        points: [
          "Unifies drivers, vehicles, tasks, routes, and KPIs",
          "API integration with external systems and webservices",
          "Eliminates disconnected spreadsheets and manual updates",
        ],
        image: "/images/images.jpg",
        imageAlt: "Connected multi-vehicle fleet inside a modern service bay",
      },
    ],
    techSpecs: [
      { label: "Platform", value: "TelemkoTrack (Real-Time GPS)" },
      { label: "Availability", value: "99.9% server uptime" },
      { label: "Data Sources", value: "GPS, Fuel, CANbus & Tachograph" },
      { label: "Driver Insights", value: "Eco Drive & work/rest analysis" },
      { label: "Reporting", value: "Automated KPIs & trip expenses" },
      { label: "Integration", value: "API for webservices & systems" },
    ],
  },
  {
    slug: "accessories",
    id: "product-accessories",
    name: "Accessories",
    badge: "Basic to Advance",
    tagline: "Analytics and compression from basic to advance",
    description:
      "Analytics and data-compression accessories ranging from basic installation kits to advanced telemetry sensors, I/O modules, and peripheral interfaces.",
    longDescription:
      "Extend every GPS installation with purpose-built accessories—from rugged wiring harnesses and ignition relays to fuel-level probes, door sensors, and driver identification peripherals engineered for continuous commercial use.",
    image: "/parts3.jpg",
    imageAlt: "Vehicle parts, brake caliper, filter, and telemetry accessories",
    imageMode: "contain-light",
    specs: ["DIN1–DIN4 / AIN1–AIN2", "Telemetry Sensors", "Peripheral Support"],
    capabilities: [
      {
        title: "Fuel Level & Theft Sensors",
        description:
          "Monitor tank volume accurately to verify refills, measure real consumption, and catch unauthorized siphoning events.",
        image: "/images/mobil.jpg",
        imageAlt: "Pouring engine fluid illustrating fuel and fluid monitoring",
      },
      {
        title: "Cargo & Door Switches",
        description:
          "Track trailer door openings, compartment security, and sensitive cargo states from departure to final delivery.",
        image: "/parts.jpg",
        imageAlt: "Assortment of automotive fleet parts and hardware",
      },
      {
        title: "Industrial Wiring Kits",
        description:
          "Color-coded, heat-resistant installation harnesses designed for clean, tamper-resistant fitment by trained technicians.",
        image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
        imageAlt: "Technician installing industrial vehicle wiring and connectors",
      },
      {
        title: "Peripheral Data Modules",
        description:
          "Scale from basic tracking setups to advanced analytics with expandable digital, analog, and serial peripheral connections.",
        image: "/images/thumb.jpg",
        imageAlt: "Close-up of vehicle engine hardware and sensor maintenance",
      },
    ],
    techSpecs: [
      { label: "Range", value: "Basic to advanced telemetry kits" },
      { label: "Sensor Inputs", value: "Fuel, temperature, door & ignition" },
      { label: "Connectivity", value: "DIN1–DIN4, AIN1–AIN2 & peripheral port" },
      { label: "Installation", value: "Color-coded 12/24V harnesses" },
      { label: "Data Handling", value: "Optimized analytics & compression" },
      { label: "Service", value: "Installed by trained professionals" },
    ],
  },
];

export function getProductBySlug(slug: string): ProductDetail | undefined {
  return PRODUCTS_DATA.find((item) => item.slug === slug);
}
