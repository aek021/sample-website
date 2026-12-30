export interface ProductCapability {
  title: string;
  description: string;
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
        description:
          "Combines GPS and GLONASS positioning for fast lock times and dependable coordinates in dense urban and highway corridors.",
        image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
        imageAlt: "Technical vehicle engine inspection for GPS hardware fitment",
      },
      {
        title: "Automotive Certification",
        description:
          "Manufactured in Europe with CE and E26 certification to endure vibration, voltage spikes, and daily commercial fleet duty.",
        image: "/images/images.jpg",
        imageAlt: "Commercial vehicles serviced inside a multi-bay workshop",
      },
      {
        title: "Flexible I/O Support",
        description:
          "Digital inputs, analog channels, and outputs ready for ignition detection, fuel monitoring, and cargo security sensors.",
        image: "/images/digitalized.jpg",
        imageAlt: "Technician running vehicle diagnostics with laptop",
      },
      {
        title: "Low Power Architecture",
        description:
          "Optimized standby power consumption protects vehicle batteries during extended parking or idle schedules.",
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
        description:
          "With TelemkoTrack you can check vehicle location and trip history, set routes, send messages to drivers, manage vehicle and driver groups, analyse vehicle and trip parameters and much more!",
        image: "/images/record.jpg",
        imageAlt: "Live vehicle tracking and route history inside TelemkoTrack",
      },
      {
        title: "Fuel Monitoring",
        description:
          "Historical and live vehicle data will help you to manage refueling, prevent theft, set real consumption rates, etc.",
        image: "/images/mobil.jpg",
        imageAlt: "Monitoring vehicle fuel consumption and refueling events",
      },
      {
        title: "Eco Drive",
        description:
          "Eco Drive automatically rates all your drivers based on driving style, wasted fuel and efficiency.",
        image: "/images/toyota-owner-benefit-masthead-m2.webp",
        imageAlt: "Technician inspecting a fleet sedan in a service bay",
      },
      {
        title: "Reporting and KPIs",
        description:
          "Telemko's GPS Tracking platform also generates automated reports and KPIs based on your requirements. You can view all your trips, trip expense, fuel reports, etc. in a summarized way.",
        image: "/images/customer satisfaction.jpg",
        imageAlt: "Reviewing summarized trip expense and fuel KPI reports",
      },
      {
        title: "Easy to Use",
        description:
          "Our software has a virtual guide that step-by-step shows where users need to click and what to select, to complete their task.",
        image: "/images/digitalized.jpg",
        imageAlt: "Step-by-step guided diagnostic and fleet platform interface",
      },
      {
        title: "CANbus Reading",
        description:
          "Detailed data directly from a vehicle’s on-board computer (CANbus) can be viewed and decisions can be taken accordingly.",
        image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
        imageAlt: "On-board vehicle engine inspection and CANbus diagnostics",
      },
      {
        title: "Tachograph & Time Analysis",
        description:
          "Remotely download tachograph unit and driver card data. Manage drivers' work and rest time periods.",
        image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
        imageAlt: "Technician servicing connected vehicle systems",
      },
      {
        title: "Connect Your Data",
        description:
          "Our platform will connect your drivers, vehicles, tasks, routes, KPIs and all other data in a single platform. TelemkoTrack also has an API which allows integration with other systems, webservices and platforms.",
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
