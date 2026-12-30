"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
    href: "/products/accessories",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setProductsOpen(false);
    setLoginOpen(false);
    if (pathname === "/") {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const activeUnderline =
    "after:absolute after:right-0 after:bottom-0 after:left-0 after:h-[2.5px] after:rounded-full after:bg-brand";

  const linkClass = (href: string) =>
    `relative whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] transition-colors hover:text-brand ${
      isActive(href) ? `text-brand ${activeUnderline}` : "text-foreground"
    }`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background">
        <div className="flex h-[88px] w-full items-center justify-between px-6 lg:px-10 xl:px-12">
          {/* Brand */}
          <Link
            href="/"
            onClick={handleHomeClick}
            aria-label="Telemko home"
            className="shrink-0"
          >
            <TelemkoLogo variant="dark" />
          </Link>

          {/* Desktop Navigation — elongated evenly across the full navbar width */}
          <nav
            className="hidden items-center lg:mx-8 lg:flex lg:flex-1 lg:justify-evenly xl:mx-12"
            aria-label="Primary"
          >
            <Link href="/" onClick={handleHomeClick} className={linkClass("/")}>
              Home
            </Link>

            <Link href="/services" className={linkClass("/services")}>
              Services
            </Link>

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
                className={`relative inline-flex items-center gap-2.5 whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] transition-colors hover:text-brand ${
                  isActive("/products")
                    ? `text-brand ${activeUnderline}`
                    : "text-foreground"
                }`}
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
                    <Link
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
                    </Link>
                  ))}
                  <div className="mt-1 border-t border-border pt-1">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="flex items-center justify-between rounded px-3 py-2 text-xs font-semibold text-brand transition-colors hover:bg-brand-soft"
                    >
                      <span>View all products</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link href="/case-studies" className={linkClass("/case-studies")}>
              Case Studies
            </Link>

            <Link href="/about" className={linkClass("/about")}>
              About us
            </Link>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="cursor-pointer whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
              Login
            </button>
          </nav>

          {/* Right primary CTA matching deskgoo.com proportions */}
          <div className="hidden shrink-0 items-center lg:flex">
            <Link
              href="/contact#contact"
              className={`relative inline-flex h-[52px] min-w-[138px] items-center justify-center rounded-[5px] bg-brand px-8 text-[16.5px] font-semibold text-white transition-colors hover:bg-brand-hover ${
                isActive("/contact")
                  ? "after:absolute after:right-0 after:-bottom-2.5 after:left-0 after:h-[2.5px] after:rounded-full after:bg-brand"
                  : ""
              }`}
            >
              Contact
            </Link>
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
            <nav className="flex flex-col gap-2" aria-label="Mobile">
              <Link
                href="/"
                onClick={handleHomeClick}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                Home
              </Link>
              <Link
                href="/services"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/services")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                Services
              </Link>
              <Link
                href="/products"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/products")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                Products
              </Link>
              <div className="ml-3 flex flex-col gap-1.5 border-l border-border pl-3">
                {PRODUCTS_MENU.map((item) => (
                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`py-1 text-sm ${
                      pathname === item.href
                        ? "font-semibold text-brand"
                        : "text-muted hover:text-foreground"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
              <Link
                href="/case-studies"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/case-studies")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                Case Studies
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/about")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                About us
              </Link>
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
              <Link
                href="/contact#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-[5px] bg-brand text-sm font-semibold text-white"
              >
                Contact
              </Link>
            </nav>
          </div>
        )}
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
