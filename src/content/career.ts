export interface JobListing {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  deadline: string;
  description: string;
  details: string;
  requirements: string[];
  applyEmail: string;
}

export const CAREER_JOBS: JobListing[] = [
  {
    id: "fleet-software-developer",
    title: "Fleet Software Developer",
    department: "Engineering",
    location: "Remote / Lithuania",
    type: "Full-time",
    deadline: "2025-06-30",
    description:
      "Build and maintain the TelemkoTrack platform. Work with GPS data, real-time tracking, and fleet management features.",
    details:
      "You'll design and implement features for our real-time GPS tracking platform, integrate third-party APIs, and ensure high availability and performance. You'll work closely with the product team to deliver robust, scalable solutions.",
    requirements: [
      "3+ years of experience with React/Next.js or Node.js",
      "Strong understanding of REST APIs and real-time data",
      "Experience with PostgreSQL and Redis",
      "Familiarity with GPS/telematics systems is a plus",
      "Excellent communication and problem-solving skills",
    ],
    applyEmail: "careers@telemko.com",
  },
  {
    id: "hardware-installation-technician",
    title: "Hardware Installation Technician",
    department: "Operations",
    location: "On-site / Field",
    type: "Full-time",
    deadline: "2025-07-15",
    description:
      "Install and calibrate GPS tracking hardware in vehicles across commercial fleets.",
    details:
      "You'll perform clean, discreet installations of GPS trackers, fuel sensors, and accessory devices in cars, vans, trucks, and heavy machinery. You'll verify signal strength, calibrate sensors, and ensure data reporting to the platform.",
    requirements: [
      "1+ year experience in automotive electronics or installation",
      "Knowledge of 12/24V vehicle electrical systems",
      "Ability to work independently and travel to client sites",
      "Valid driver's license",
      "Attention to detail and safety awareness",
    ],
    applyEmail: "careers@telemko.com",
  },
  {
    id: "marketing-specialist",
    title: "Marketing Specialist",
    department: "Marketing",
    location: "On-site / Vilnius",
    type: "Full-time",
    deadline: "2025-08-01",
    description:
      "Drive brand awareness and lead generation for Telemko's fleet management solutions.",
    details:
      "You'll plan and execute marketing campaigns across digital channels, manage social media presence, create content for the website, and analyze campaign performance to optimize ROI.",
    requirements: [
      "2+ years of experience in B2B marketing",
      "Strong copywriting and content creation skills",
      "Experience with SEO, SEM, and social media advertising",
      "Analytical mindset with data-driven approach",
      "Fluency in English and Lithuanian",
    ],
    applyEmail: "careers@telemko.com",
  },
];

export function getJobById(id: string): JobListing | undefined {
  return CAREER_JOBS.find((job) => job.id === id);
}

export function getDepartments(): string[] {
  return [...new Set(CAREER_JOBS.map((job) => job.department))];
}

export function getLocations(): string[] {
  return [...new Set(CAREER_JOBS.map((job) => job.location))];
}

export function getTypes(): string[] {
  return [...new Set(CAREER_JOBS.map((job) => job.type))];
}