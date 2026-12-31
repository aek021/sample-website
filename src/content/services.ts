import type { DetailModalItem } from "@/components/DetailModal";
import type { SplitFeatureItem } from "@/components/FeatureSplitBand";

export interface ServiceDetail extends DetailModalItem {
  id: string;
  featureHeading: string;
  featureItems: SplitFeatureItem[];
}

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "quality-products",
    eyebrow: "Telemko Service · Quality",
    title: "Quality Products",
    description:
      "From our software to hardware, all are made by high class Engineers from Europe with 99.8% build quality.",
    image: "/images/thumb.jpg",
    imageAlt: "Precision vehicle hardware inspection and maintenance",
    highlights: [
      "European-manufactured GPS/GLONASS/GSM hardware with 99.8% build quality",
      "Ruptela and Teltonika devices engineered for commercial fleet duty",
      "TelemkoTrack platform built for 99.9% server uptime and accurate reporting",
      "CE & E26 certified reliability for trucks, vans, buses, and machinery",
    ],
    featureHeading: "Our quality standards and hardware",
    featureItems: [
      {
        title: "99.8% Build Quality",
        description:
          "European-manufactured GPS, GLONASS, and GSM hardware built for continuous field reliability.",
      },
      {
        title: "Ruptela & Teltonika",
        description:
          "Proven tracking devices engineered for trucks, vans, buses, and heavy machinery.",
      },
      {
        title: "99.9% Server Uptime",
        description:
          "TelemkoTrack keeps every vehicle connected with dependable real-time monitoring and reports.",
      },
      {
        title: "CE & E26 Certified",
        description:
          "Automotive-grade certification tested for vibration, voltage stability, and harsh duty.",
      },
    ],
    specs: [
      { label: "Origin", value: "Made in Europe (EU)" },
      { label: "Build Quality", value: "99.8% verified" },
      { label: "Certifications", value: "CE · E26" },
      { label: "Server Uptime", value: "99.9%" },
    ],
    noteLabel: "Standard",
    noteText:
      "Every terminal and platform release is tested for uninterrupted field performance.",
    ctaLabel: "Request details",
    ctaHref: "/contact#contact",
  },
  {
    id: "business-solution",
    eyebrow: "Telemko Service · Strategy",
    title: "Business Solution",
    description:
      "Our business professionals will help you to maximize your business profit through our services.",
    image: "/images/digitalized.jpg",
    imageAlt: "Technician running diagnostic software on a fleet vehicle",
    highlights: [
      "Fleet cost analysis targeting fuel loss, idle time, and route waste",
      "Custom dashboards and automated KPI reports for management",
      "Eco Drive coaching insights to cut wear-and-tear expenses",
      "Integrated transport control tailored to your business model",
    ],
    featureHeading: "Our business and fleet solutions",
    featureItems: [
      {
        title: "Fleet Cost Analysis",
        description:
          "Pinpoint fuel loss, excessive idling, and route waste across every commercial vehicle.",
      },
      {
        title: "Custom Dashboards",
        description:
          "Automated KPI reports and tailored workflows aligned to how your operations team works.",
      },
      {
        title: "Eco Drive Insights",
        description:
          "Identify harsh braking, speeding, and bad driving habits to lower wear-and-tear expenses.",
      },
      {
        title: "Integrated Control",
        description:
          "Connect drivers, vehicles, tasks, and API integrations into one transport management view.",
      },
    ],
    specs: [
      { label: "Focus", value: "Profit & efficiency" },
      { label: "Customization", value: "Client-specific workflows" },
      { label: "Reporting", value: "Automated KPIs & trips" },
      { label: "Integration", value: "TelemkoTrack API ready" },
    ],
    noteLabel: "Ideal for",
    noteText:
      "Transport companies, logistics operators, and commercial fleet owners seeking measurable ROI.",
    ctaLabel: "Talk to our team",
    ctaHref: "/contact#contact",
  },
  {
    id: "support-24-7",
    eyebrow: "Telemko Service · Support",
    title: "24/7 Support",
    description:
      "We are all about customer service. Get all the support you need wherever and whenever needed.",
    image: "/images/images (1).jpg",
    imageAlt: "Friendly service specialist ready for 24/7 customer support",
    highlights: [
      "Round-the-clock technical assistance for active fleet deployments",
      "Lifetime product support backed by dedicated specialists",
      "Remote diagnostics, alert tuning, and dashboard guidance",
      "Fast response to keep every vehicle monitored with zero blind spots",
    ],
    featureHeading: "Our customer support commitment",
    featureItems: [
      {
        title: "24/7 Assistance",
        description:
          "Round-the-clock technical help for active fleet deployments wherever and whenever needed.",
      },
      {
        title: "Lifetime Support",
        description:
          "Ongoing product support from dedicated Telemko specialists across every installed unit.",
      },
      {
        title: "Remote Diagnostics",
        description:
          "Fast alert tuning, device health checks, and step-by-step dashboard guidance.",
      },
      {
        title: "Rapid Resolution",
        description:
          "Responsive service designed to keep your fleet visible with zero operational blind spots.",
      },
    ],
    specs: [
      { label: "Availability", value: "24/7 assistance" },
      { label: "Coverage", value: "Lifetime product support" },
      { label: "Email", value: "info@telemko.com" },
      { label: "Phone", value: "+977 9876543210" },
    ],
    noteLabel: "Promise",
    noteText:
      "Hassle-free customer service focused on reliability and fast issue resolution.",
    ctaLabel: "Contact support",
    ctaHref: "/contact#contact",
  },
  {
    id: "professional-installation",
    eyebrow: "Telemko Service · Fitment",
    title: "Professional Installation",
    description:
      "Trained professionals will install the required hardware in your vehicle.",
    image: "/images/1_JktzC9GrA_l4yz0cCy8a5Q.jpg",
    imageAlt: "Trained professional installing hardware inside a vehicle engine bay",
    highlights: [
      "Clean, discreet, tamper-resistant fitment by trained technicians",
      "Safe 12/24V wiring integration across light and heavy vehicles",
      "Calibration for fuel sensors, ignition inputs, and door switches",
      "Live signal and data-reporting verification before handoff",
    ],
    featureHeading: "Our vehicle installation process",
    featureItems: [
      {
        title: "Discreet Fitment",
        description:
          "Clean, tamper-resistant hardware installation performed by trained Telemko technicians.",
      },
      {
        title: "12/24V Wiring",
        description:
          "Safe electrical integration across light cars, commercial vans, trucks, and machinery.",
      },
      {
        title: "Sensor Calibration",
        description:
          "Accurate setup for fuel level sensors, ignition inputs, CANbus, and cargo door switches.",
      },
      {
        title: "Live Verification",
        description:
          "Complete GPS signal and platform data verification before every vehicle handoff.",
      },
    ],
    specs: [
      { label: "Technicians", value: "Trained professionals" },
      { label: "Voltage Support", value: "12 / 24V DC" },
      { label: "Accessories", value: "Fuel, door & CANbus ready" },
      { label: "Verification", value: "Post-install live test" },
    ],
    noteLabel: "Coverage",
    noteText:
      "Available for single vehicles, mixed commercial fleets, and heavy industrial machinery.",
    ctaLabel: "Schedule install",
    ctaHref: "/contact#contact",
  },
];
