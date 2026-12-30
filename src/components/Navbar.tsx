"use client";

import { useState } from "react";
import { TelemkoLogo } from "./TelemkoLogo";
import { LoginModal } from "./LoginModal";

interface DropdownItem {
  label: string;
  description: string;
  href: string;
}

const PRODUCTS_MENU: DropdownItem[] = [
  {
    label: "Hardware",
    description: "99.8% Product quality, Made in EU",
    href: "#product-hardware",
  },
  {
    label: "Software",
    description: "Proactive and Customer adjustable",
    href: "#product-software",
  },
  {
    label: "Accessories",
    description: "Analytics and compression from basic to advance",
    href: "#product-accessories",
  },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/70 bg-background">
        <div className="mx-auto flex h-[86px] max-w-[1440px] items-center px-6 lg:px-8">
          {/* Brand */}
          <a href="#home" aria-label="Telemko home" className="shrink-0">
            <TelemkoLogo variant="dark" />
          </a>

          {/* Desktop Navigation — left-grouped next to logo matching reference image */}
          <nav
            className="hidden items-center gap-8 lg:ml-14 lg:flex xl:ml-16 xl:gap-10"
            aria-label="Primary"
          >
            <a
              href="#home"
              className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
              Home
            </a>

            <a
              href="#services"
              className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
              Services
            </a>

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsOpen(true)}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                onClick={() => setProductsOpen((prev) => !prev)}
                className="inline-flex items-center gap-2.5 whitespace-nowrap py-2 text-[16px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
              >
                <span>Products</span>
                <svg
                  className={`h-3.5 w-3.5 text-brand transition-transform ${
                    productsOpen ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M3.5 5.75L8 10.25l4.5-4.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {productsOpen && (
                <div className="absolute top-full left-0 w-72 rounded-md border border-border bg-background p-2 shadow-xl">
                  {PRODUCTS_MENU.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="block rounded px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <span className="block text-sm font-semibold text-foreground">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-muted">
                        {item.description}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>

            <a
              href="#about"
              className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
              About us
            </a>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="whitespace-nowrap text-[16px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
              Login
            </button>
          </nav>

          {/* Right primary CTA matching reference image proportions */}
          <div className="ml-auto hidden items-center lg:flex">
            <a
              href="#contact"
              className="inline-flex h-[50px] min-w-[126px] items-center justify-center rounded-[5px] bg-brand px-8 text-[15px] font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Contact
            </a>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded border border-border text-foreground lg:hidden"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4.5 4.5l9 9M13.5 4.5l-9 9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 5.5h12M3 9h12M3 12.5h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile drawer */}
        {mobileOpen && (
          <div className="border-t border-border bg-background px-6 py-5 lg:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile">
              <a
                href="#home"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-semibold text-foreground"
              >
                Home
              </a>
              <a
                href="#services"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-semibold text-foreground"
              >
                Services
              </a>
              <a
                href="#products"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-semibold text-foreground"
              >
                Products
              </a>
              <a
                href="#about"
                onClick={() => setMobileOpen(false)}
                className="py-1.5 text-[15px] font-semibold text-foreground"
              >
                About us
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLoginOpen(true);
                }}
                className="py-1.5 text-left text-[15px] font-semibold text-foreground"
              >
                Login
              </button>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-[5px] bg-brand text-sm font-semibold text-white"
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
