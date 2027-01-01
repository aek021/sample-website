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
    description?: string;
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
      "Real-time information on vehicle, driver and cargo enables transport owners to make better decisions that contribute to business growth and success.The GPS tracking device with the Telemko's Fleet Management Software creates a solution that is suitable for all fleet types and sizes.",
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
          "Fleet monitoring gives greater control over the fleet resulting in reduced vehicle operating costs and saved employee time. It also enables timely decisions to be made based on accurate data, and improves the overall efficiency of the business process."
        },
        {
          title: "Secure cargo and passengers",
          description:
          "Real-time data and alerts enable transport managers to react instantly to critical or unplanned situations and avoid possible financials losses or damage to vehicle, cargo or driver."
        },
        {
          title: "Safe and effective vehicle use",
          description:
          "Real-time information improves the work efficiency of transport managers and drivers, and contributes to overall vehicle safety. The solution allows vehicle ignitions to be blocked, and, in the case of theft, vital information can be provided for vehicle recovery."
        },
      ],
    },
    specs: [],
  },
  {
    slug: "fuel-control",
    eyebrow: "Telemko Solution · Fuel",
    title: "Fuel Monitoring and Control",
    description: "Fuel costs can account for one-third of all fleet operation costs.",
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
    specs: [],
    howItWorks: {
      eyebrow: "How does it work?",
      heading: "Fuel monitoring and control solution parts:",
      steps: [
        {
          number: "01",
          title: "GPS tracking device",
          description: "",
        },
        {
          number: "02",
          title: "TrustTrack platform",
          description: "",
        },
        {
          number: "03",
          title: "Fuel level sensor",
          description: "",
        },
      ],
      description:
        "GPS tracking device collects fuel level and consumption information from vehicle on-board computer (CANbus) or from a fuel level sensor, which is installed into the fuel tank. Collected data is transmitted to TrustTrack platform, where the fleet manager can view it and use it to make the right decisions.",
    },
    features: {
      eyebrow: "Fuel Control Features",
      heading: "Stop fuel loss and audit every liter.",
      items: [
        {
          title: "Fuel tank control",
          description:
            "Monitor where, when and how much fuel was filled into the tank. Make sure, that all purchased fuel was inputted into the tank.",
        },
        {
          title: "Fuel theft protection",
          description:
            "Know where, when and how much fuel was drained from the vehicle and get immediate notifications. Fuel graphic will help you to identify fuel theft events – sudden fuel level drops are marked red and inform about fuel theft.",
        },
        {
          title: "Compare drivers",
          description:
            "Rate drivers or vehicles according to their fuel consumption and traveled distance. Set real fuel consumption rates for vehicles.",
        },
        {
          title: "Reports and analytics",
          description:
            "Analyse fuel level and consumption history to improve fleet management. Save time and create automatic reports for fuel level and consumption and subscribe them via email.",
        },
        {
          title: "Instant notifications",
          description:
            "Get instant notification on fuel draining and re-fueling events via SMS, email or App.",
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
      "Fuel savings and control",
      "Driver behaviour and motivation",
      "Secure cargo and passengers",
    ],
    specs: [],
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
      "Cargo security",
      "Vehicle safety",
      "Perishable cargo protection",
    ],
    specs: [],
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
