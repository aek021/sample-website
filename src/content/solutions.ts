// Solutions content: the 4 core Telemko fleet solutions and their detail pages.

export interface SolutionStep {
  number: string;
  title: string;
  description: string;
}

export interface SolutionFeature {
  title: string;
  description: string;
}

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
  howItWorks?: {
    eyebrow: string;
    heading: string;
    steps: SolutionStep[];
  };
  features?: {
    eyebrow: string;
    heading: string;
    items: SolutionFeature[];
  };
  sensors?: {
    eyebrow: string;
    heading: string;
    items: SolutionFeature[];
  };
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
      "Real-time information on vehicle, driver and cargo enables transport owners to make better decisions that contribute to business growth and success. The GPS tracking device with Telemko’s Fleet Management Software creates a solution that is suitable for all fleet types and sizes.",
    ctaLabel: "Read more",
    image: "/images/record.jpg",
    imageAlt: "Fleet specialist monitoring real-time vehicle tracking data on a tablet",
    highlights: [
      "Fast and effective fleet management",
      "Secure cargo and passengers",
      "Safe and effective vehicle use",
    ],
    features: {
      eyebrow: "Fleet Control Features",
      heading: "Our fleet monitoring and control solutions",
      items: [
        {
          title: "Fast and effective fleet management",
          description:
            "Monitor live vehicle locations, routes, and trip status from one dashboard for quicker dispatch decisions.",
        },
        {
          title: "Secure cargo and passengers",
          description:
            "Keep cargo, vehicles, and passengers under constant watch with instant geofence and movement alerts.",
        },
        {
          title: "Safe and effective vehicle use",
          description:
            "Track mileage, engine usage, and driving patterns to reduce waste and prevent unauthorized vehicle operation.",
        },
      ],
    },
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
    "Fuel costs can account for one-third of all fleet operation costs. For fleet to be effective and achieve maximum profitability a continuous fuel monitoring and control solution is a must. Telemko's fuel monitoring and control solution provides companies with detailed fuel information and enables them to control and optimise their fuel costs.",
    ctaLabel: "Read more",
    image: "/images/mobil.jpg",
    imageAlt: "Pouring automotive fluid representing real-time fuel tank monitoring",
    highlights: [
      "Fuel tank control",
      "Fuel theft protection",
      "Compare drivers",
      "Reports and analytics",
      "Instant notifications",
      
    ],
    specs: [
      { label: "Data Source", value: "CANbus or Fuel Sensor" },
      { label: "Sensor Accuracy", value: "Up to 99.5% (Capacitive)" },
      { label: "Theft Detection", value: "Instant drain alerts" },
      { label: "Platform", value: "TelemkoTrack Live & Reports" },
    ],
    howItWorks: {
      eyebrow: "How It Works",
      heading: "Three core components behind accurate fuel control.",
      steps: [
        {
          number: "01",
          title: "GPS tracking device",
          description:
            "A GPS tracking device collects live fuel level, consumption, and location data from the vehicle’s on-board computer (CANbus) or connected fuel level sensors, then transmits it securely over cellular connectivity.",
        },
        {
          number: "02",
          title: "TrustTrack platform",
          description:
            "Received fuel and location metrics appear in real time inside the TrustTrack platform as visual fuel graphs, refueling audits, consumption comparisons, and instant alerts for irregular drops or drains.",
        },
        {
          number: "03",
          title: "Fuel Level Sensors",
          description:
            "High-precision capacitive (up to 99.5% accuracy) or non-invasive ultrasonic sensors mounted on the tank measure exact fuel volumes, verify refills, and detect unauthorized siphoning.",
        },
      ],
    },
    features: {
      eyebrow: "Fuel Control Features",
      heading: "Stop fuel loss and audit every liter.",
      items: [
        {
          title: "Fuel Theft Protection",
          description:
            "Detect exactly where, when, and how much fuel is drained from any vehicle with immediate notifications on sudden drops.",
        },
        {
          title: "Visual Fuel Graphs",
          description:
            "Suspicious or sudden fuel drops are clearly highlighted in red on live and historical fuel graphs for rapid verification.",
        },
        {
          title: "Refueling Audits",
          description:
            "Track exact location, time, and volume added during every refill so every purchased liter goes into the vehicle tank.",
        },
        {
          title: "Driver & Vehicle Comparison",
          description:
            "Benchmark vehicles and drivers by consumption per distance to uncover idling waste, harsh driving, and cost anomalies.",
        },
      ],
    },
    sensors: {
      eyebrow: "Supported Sensors",
      heading: "Precision hardware options for every tank.",
      items: [
        {
          title: "Capacitive Fuel Sensor",
          description:
            "Monitors fuel levels accurately across commercial tanks and reservoirs with up to 99.5% precision and long service life.",
        },
        {
          title: "Ultrasonic Fuel Sensor",
          description:
            "Records refueling and consumption digitally without drilling into the fuel tank—fast to install, reliable, and stable.",
        },
        {
          title: "Direct CANbus (FMS) Reading",
          description:
            "Pulls native fuel level and consumption parameters directly from compatible heavy-vehicle on-board computers.",
        },
      ],
    },
  },
  {
    slug: "eco-drive",
    eyebrow: "Telemko Solution · Drivers",
    title: "Eco Drive",
    description:
      "Bad driving habits affect the vehicle causing financial loss. Monitor and improve your drivers.",
    longDescription:
      "Teaching drivers small simple driving habits will save a business a significant amount of fuel and reduce vehicle maintenance costs. This solution processes trip data and creates insights into possible improvements for increasing fleet performance.",
    ctaLabel: "Read more",
    image: "/images/toyota-owner-benefit-masthead-m2.webp",
    imageAlt: "Technician inspecting a fleet vehicle maintained with Eco Drive insights",
    highlights: [
      "Identifies harsh braking, rapid acceleration, idling, and speeding",
      "Ranks drivers by safety and fuel efficiency for coaching or incentives",
      "Lowers fuel consumption and extends overall vehicle lifespan",
      "Improves safety for vehicles, cargo, drivers, and passengers",
    ],
    specs: [
      { label: "Scoring", value: "Safety & efficiency ranking" },
      { label: "Data Source", value: "Processed trip telemetry" },
      { label: "Benefits", value: "Fuel savings & lower wear" },
      { label: "Platform", value: "TelemkoTrack integrated" },
    ],
    features: {
      eyebrow: "Key Benefits",
      heading: "Smarter driving habits across your entire fleet.",
      items: [
        {
          title: "Fuel savings and control",
          description:
            "Bad driving habits such as harsh braking or acceleration, idling, or speeding waste fuel and increase its consumption. The Eco-drive solution identifies these bad habits and shows how employee driving style should change in order to save fuel.",
        },
        {
          title: "Driver behaviour and motivation",
          description:
            "Detailed trip information permits the ranking of drivers by safety or fuel efficiency, and the creation of a salary system based on their performance. This can be used to motivate drivers and improve their driving style.",
        },
        {
          title: "Secure cargo and passengers",
          description:
            "A safer and more relaxed driving style also contributes to the safety of vehicle, cargo and driver by reducing the risk of accidents. Moreover it creates a better experience for passengers and prolongs the life of the vehicle.",
        },
      ],
    },
  },
  {
    slug: "cargo-security",
    eyebrow: "Telemko Solution · Security",
    title: "Vehicle and Cargo Security",
    description:
      "Improve the security of your vehicle with our vehicle sensors and keep it under watch.",
    longDescription:
      "Commercial vehicles and the cargoes they carry are expensive assets that can cause serious financial damage to the business if they are not well protected. This solution has a set of various features and assets to improve the security of vehicle and cargo.",
    ctaLabel: "Read more",
    image:
      "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
    imageAlt: "Technician inspecting vehicle engine and security sensor connections",
    highlights: [
      "Additional door sensors and trailer-opening notifications",
      "Remote ignition blocking and emergency alert buttons",
      "Driver identification to track who is responsible at any time",
      "Temperature monitoring from refrigeration units or dedicated sensors",
    ],
    specs: [
      { label: "Cargo Alerts", value: "Door & trailer sensors" },
      { label: "Anti-Theft", value: "Remote ignition blocking" },
      { label: "Identification", value: "Driver ID tracking" },
      { label: "Cold Chain", value: "Temperature sensors" },
    ],
    features: {
      eyebrow: "Security Features",
      heading: "Complete protection for vehicles, drivers, and cargo.",
      items: [
        {
          title: "Cargo security",
          description:
            "Additional door sensors and trailer-opening notifications help to protect cargo from unauthorized use by instantly informing the driver and transport manager.",
        },
        {
          title: "Vehicle safety",
          description:
            "Remote ignition blocking and alert buttons prevent a vehicle from being stolen. Different means of driver identification allow those responsible for the vehicle and cargo at a certain time to be determined.",
        },
        {
          title: "Perishable cargo protection",
          description:
            "Ensuring the right temperature is essential for perishable goods transportation. With this solution, the temperature can be monitored directly from the refrigerating equipment, and temperature sensors can be installed for extra protection.",
        },
      ],
    },
  },
];

export function getSolutionBySlug(slug: string): SolutionItem | undefined {
  return SOLUTIONS_DATA.find((item) => item.slug === slug);
}
