"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { TelemkoLogo } from "./TelemkoLogo";
import { LoginModal } from "./LoginModal";

import {
  NAV_CONTENT,
  NAV_LABELS,
  PRODUCTS_MENU,
  SERVICES_MENU,
} from "@/content/navbar";

function DropdownArrow() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex h-6 w-6 shrink-0 -translate-x-1 items-center justify-center rounded-[4px] bg-brand text-white opacity-0 transition-all duration-200 group-hover:translate-x-0 group-hover:bg-brand-hover group-hover:opacity-100"
    >
      <svg width="12" height="12" viewBox="0 0 16 16" fill="none">
        <path
          d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleHomeClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    setMobileOpen(false);
    setServicesOpen(false);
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
            aria-label={NAV_LABELS.brandHomeAriaLabel}
            className="shrink-0"
          >
            <TelemkoLogo variant="dark" />
          </Link>

          {/* Desktop Navigation — elongated evenly across the full navbar width */}
          <nav
            className="hidden items-center lg:mx-8 lg:flex lg:flex-1 lg:justify-evenly xl:mx-12"
            aria-label={NAV_LABELS.primaryNavAriaLabel}
          >
            <Link href="/" onClick={handleHomeClick} className={linkClass("/")}>
              {NAV_CONTENT.home}
            </Link>

            {/* Services dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setServicesOpen(true);
                setProductsOpen(false);
              }}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button
                type="button"
                aria-expanded={servicesOpen}
                onClick={() => {
                  setServicesOpen((prev) => !prev);
                  setProductsOpen(false);
                }}
                className={`relative inline-flex items-center gap-2.5 whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] transition-colors hover:text-brand ${
                  isActive("/services")
                    ? `text-brand ${activeUnderline}`
                    : "text-foreground"
                }`}
              >
                <span>{NAV_CONTENT.services}</span>
                <svg
                  className={`h-3.5 w-3.5 text-brand transition-transform ${
                    servicesOpen ? "rotate-180" : ""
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

              {servicesOpen && (
                <div className="absolute top-full left-0 w-80 rounded-md border border-border bg-background p-2 shadow-xl">
                  <div className="mb-1 border-b border-border pb-1">
                    <Link
                      href="/services"
                      onClick={() => setServicesOpen(false)}
                      className="group flex items-center justify-between gap-3 rounded px-3 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft hover:text-brand-hover"
                    >
                      <span>{NAV_CONTENT.allServices}</span>
                      <DropdownArrow />
                    </Link>
                  </div>
                  {SERVICES_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setServicesOpen(false)}
                      className="group flex items-center justify-between gap-3 rounded px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {item.description}
                        </span>
                      </span>
                      <DropdownArrow />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Products dropdown */}
            <div
              className="relative"
              onMouseEnter={() => {
                setProductsOpen(true);
                setServicesOpen(false);
              }}
              onMouseLeave={() => setProductsOpen(false)}
            >
              <button
                type="button"
                aria-expanded={productsOpen}
                onClick={() => {
                  setProductsOpen((prev) => !prev);
                  setServicesOpen(false);
                }}
                className={`relative inline-flex items-center gap-2.5 whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] transition-colors hover:text-brand ${
                  isActive("/products")
                    ? `text-brand ${activeUnderline}`
                    : "text-foreground"
                }`}
              >
                <span>{NAV_CONTENT.products}</span>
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
                <div className="absolute top-full left-0 w-80 rounded-md border border-border bg-background p-2 shadow-xl">
                  <div className="mb-1 border-b border-border pb-1">
                    <Link
                      href="/products"
                      onClick={() => setProductsOpen(false)}
                      className="group flex items-center justify-between gap-3 rounded px-3 py-2.5 text-sm font-semibold text-brand transition-colors hover:bg-brand-soft hover:text-brand-hover"
                    >
                      <span>{NAV_CONTENT.allProducts}</span>
                      <DropdownArrow />
                    </Link>
                  </div>
                  {PRODUCTS_MENU.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setProductsOpen(false)}
                      className="group flex items-center justify-between gap-3 rounded px-3 py-2.5 transition-colors hover:bg-surface"
                    >
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold text-foreground transition-colors group-hover:text-brand">
                          {item.label}
                        </span>
                        <span className="mt-0.5 block text-xs text-muted">
                          {item.description}
                        </span>
                      </span>
                      <DropdownArrow />
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link href="/about" className={linkClass("/about")}>
              {NAV_CONTENT.aboutUs}
            </Link>

            <button
              type="button"
              onClick={() => setLoginOpen(true)}
              className="cursor-pointer whitespace-nowrap py-2 text-[17.5px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:text-brand"
            >
                {NAV_CONTENT.login}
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
              {NAV_CONTENT.contact}
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            type="button"
            className="ml-auto inline-flex h-10 w-10 items-center justify-center rounded border border-border text-foreground lg:hidden"
            aria-label={mobileOpen ? NAV_LABELS.closeMenuAriaLabel : NAV_LABELS.openMenuAriaLabel}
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
            <nav className="flex flex-col gap-2" aria-label={NAV_LABELS.mobileNavAriaLabel}>
              <Link
                href="/"
                onClick={handleHomeClick}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
              {NAV_CONTENT.home}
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
                {NAV_CONTENT.services}
              </Link>
              <div className="ml-3 flex flex-col gap-1.5 border-l border-border pl-3">
                {SERVICES_MENU.map((item) => (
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
                href="/products"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/products")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
                {NAV_CONTENT.products}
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
                href="/about"
                onClick={() => setMobileOpen(false)}
                className={`w-fit py-1.5 text-[15px] font-semibold ${
                  isActive("/about")
                    ? "border-b-2 border-brand text-brand"
                    : "text-foreground"
                }`}
              >
              {NAV_CONTENT.aboutUs}
            </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  setLoginOpen(true);
                }}
                className="py-1.5 text-left text-[15px] font-semibold text-foreground"
              >
                {NAV_CONTENT.login}
              </button>
              <Link
                href="/contact#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex h-12 w-full items-center justify-center rounded-[5px] bg-brand text-sm font-semibold text-white"
              >
              {NAV_CONTENT.contact}
            </Link>
            </nav>
          </div>
        )}
      </header>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
