// Navbar content: the Products dropdown and the navigation labels.

export interface NavItem {
  label: string;
  description: string;
  href: string;
}

export const NAV_CONTENT = {
  home: "Home",
  services: "Services",
  products: "Products",
  aboutUs: "About us",
  login: "Login",
  contact: "Contact",
  allProducts: "All Products",
  allServices: "All Services",
  viewAllProducts: "View all products",
};

export interface DropdownItem {
  label: string;
  description: string;
  href: string;
}

export const SERVICES_MENU: DropdownItem[] = [
  {
    label: "Quality Products",
    description: "European-engineered hardware, 99.8% quality",
    href: "/services/quality-products",
  },
  {
    label: "Business Solution",
    description: "Maximize fleet profit with tailored insights",
    href: "/services/business-solution",
  },
  {
    label: "24/7 Support",
    description: "Round-the-clock lifetime customer assistance",
    href: "/services/support-24-7",
  },
  {
    label: "Professional Installation",
    description: "Trained fitment and sensor calibration",
    href: "/services/professional-installation",
  },
];

export const PRODUCTS_MENU: DropdownItem[] = [
  {
    label: "Hardware",
    description: "99.8% Product quality, Made in EU",
    href: "/products/hardware",
  },
  {
    label: "Software",
    description: "Proactive and Customer adjustable",
    href: "/products/software",
  },
  {
    label: "Accessories",
    description: "Analytics and compression from basic to advance",
    href: "/products/accessories#accessories",
  },
];

export const NAV_LABELS = {
  brandHomeAriaLabel: "Telemko home",
  primaryNavAriaLabel: "Primary",
  mobileNavAriaLabel: "Mobile",
  closeMenuAriaLabel: "Close menu",
  openMenuAriaLabel: "Open menu",
} as const;