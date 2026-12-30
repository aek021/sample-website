export type HardwareBrand = "Ruptela" | "Teltonika";

export const HARDWARE_BRANDS: ("All" | HardwareBrand)[] = [
  "All",
  "Ruptela",
  "Teltonika",
];

export interface HardwareDevice {
  id: string;
  name: string;
  brand: HardwareBrand;
  category: string;
  description: string;
  targetUse: string;
  image: string;
  imageAlt: string;
  imageMode?: "cover" | "contain-light";
  useEnhancedFilter?: boolean;
  features: string[];
  specs: {
    label: string;
    value: string;
  }[];
}

export const HARDWARE_DEVICES: HardwareDevice[] = [
  {
    id: "ruptela-fm-pro4",
    name: "Ruptela FM-Pro4",
    brand: "Ruptela",
    category: "Heavy Vehicles & CANbus",
    description:
      "Advanced GPS tracker built for heavy vehicles with direct CANbus (FMS) data reading and RS232/RS485 peripheral interfaces.",
    targetUse: "Trucks, tippers, heavy machinery, and long-haul commercial fleets",
    image: "/images/auto-mechanic-working-car-engine-technical-car-inspection-service_181624-57041.avif",
    imageAlt: "Technical inspection of heavy vehicle engine systems for Ruptela FM-Pro4",
    features: [
      "Direct CANbus (FMS) vehicle parameter reading",
      "RS232 and RS485 serial interfaces for fuel sensors & ID readers",
      "Built to European industrial standards for continuous heavy duty",
      "Real-time monitoring, Eco Drive, and trip telemetry support",
    ],
    specs: [
      { label: "Manufacturer", value: "Ruptela (Made in Europe)" },
      { label: "Interfaces", value: "CANbus (FMS), RS232, RS485" },
      { label: "Connectivity", value: "2G / 3G cellular network" },
      { label: "Target Fleet", value: "Heavy vehicles & machinery" },
      { label: "Power Input", value: "12 / 24V DC industrial" },
      { label: "Security", value: "256-bit encrypted channel" },
    ],
  },
  {
    id: "ruptela-fm-eco4-plus-s",
    name: "Ruptela FM-Eco4+ S",
    brand: "Ruptela",
    category: "Harsh Environments",
    description:
      "Rugged IP67 waterproof and dustproof tracker with backup battery, fuel monitoring support, and remote engine blocking.",
    targetUse: "Standard commercial vehicles, exposed trailers, motorcycles, and outdoor equipment",
    image: "/images/thumb.jpg",
    imageAlt: "Engine bay inspection and rugged tracker installation for Ruptela FM-Eco4+ S",
    features: [
      "IP67-certified waterproof and dustproof protective housing",
      "Internal backup battery triggers tamper & disconnection alerts",
      "Supports fuel monitoring, engine blocking, and Eco Drive scoring",
      "Accurate GPS / GLONASS positioning and mileage tracking",
    ],
    specs: [
      { label: "Manufacturer", value: "Ruptela (Made in Europe)" },
      { label: "Enclosure", value: "IP67 waterproof & dustproof" },
      { label: "Backup Power", value: "Internal backup battery" },
      { label: "Monitoring", value: "Location, fuel & Eco Drive" },
      { label: "Target Fleet", value: "Harsh environments & cargo" },
      { label: "Anti-Theft", value: "Remote engine block support" },
    ],
  },
  {
    id: "teltonika-fmb920",
    name: "Teltonika FMB920",
    brand: "Teltonika",
    category: "Light Vehicles & Compact",
    description:
      "Compact, smart GPS tracker with Bluetooth connectivity, internal high-gain antennas, backup battery, and IP54 casing.",
    targetUse: "Cars, vans, rental fleets, taxis, delivery vehicles, and insurance telematics",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician configuring Teltonika FMB920 light vehicle tracker",
    features: [
      "Compact smart form factor for discreet vehicle installation",
      "Bluetooth support for wireless sensors and hands-free audio",
      "Internal high-gain GNSS and GSM antennas",
      "Integrated backup battery with IP54-rated enclosure",
    ],
    specs: [
      { label: "Manufacturer", value: "Teltonika (Made in Europe)" },
      { label: "Enclosure", value: "IP54 compact casing" },
      { label: "Antennas", value: "Internal high-gain GNSS / GSM" },
      { label: "Wireless", value: "Bluetooth sensor connectivity" },
      { label: "Backup Power", value: "Integrated backup battery" },
      { label: "Target Fleet", value: "Cars, vans & rental fleets" },
    ],
  },
  {
    id: "teltonika-fmb125",
    name: "Teltonika FMB125",
    brand: "Teltonika",
    category: "Cross-Border & Dual-SIM",
    description:
      "Professional fleet tracker with dual-SIM redundancy, internal GSM and external GNSS antennas, and extended data transfer.",
    targetUse: "Cross-border logistics, interstate transport, and commercial fleets",
    image: "/images/images.jpg",
    imageAlt: "Multiple commercial fleet vehicles inside a professional service workshop",
    features: [
      "Dual-SIM functionality for reliable cross-border tracking",
      "External GNSS antenna for superior signal in challenging mounts",
      "Bluetooth connectivity for external sensors and peripherals",
      "Extended data-transfer support for enterprise fleet analytics",
    ],
    specs: [
      { label: "Manufacturer", value: "Teltonika (Made in Europe)" },
      { label: "SIM Support", value: "Dual-SIM redundancy" },
      { label: "Antennas", value: "Internal GSM · External GNSS" },
      { label: "Wireless", value: "Bluetooth connectivity" },
      { label: "Target Fleet", value: "Cross-border fleet transport" },
      { label: "Build Standard", value: "European professional grade" },
    ],
  },
  {
    id: "teltonika-fmb010",
    name: "Teltonika FMB010",
    brand: "Teltonika",
    category: "Plug & Track / OBD",
    description:
      "Easy plug-and-track real-time OBD tracker with Bluetooth connectivity, Micro SD card support, and anti-theft protection.",
    targetUse: "Fast deployments, light commercial cars, leasing, and OBD diagnostics",
    image: "/images/toyota-owner-benefit-masthead-m2.webp",
    imageAlt: "Technician inspecting a sedan in a bright service bay",
    features: [
      "Simple plug-and-track installation via vehicle OBD port",
      "Reads on-board computer parameters including speed & RPM",
      "Bluetooth connectivity and Micro SD card storage support",
      "Built-in advanced anti-theft alerting capabilities",
    ],
    specs: [
      { label: "Manufacturer", value: "Teltonika (Made in Europe)" },
      { label: "Installation", value: "Plug & Track (OBD)" },
      { label: "Storage", value: "Micro SD card support" },
      { label: "Wireless", value: "Bluetooth connectivity" },
      { label: "Data Reading", value: "Speed, RPM, mileage & fuel" },
      { label: "Security", value: "Advanced anti-theft system" },
    ],
  },
];
