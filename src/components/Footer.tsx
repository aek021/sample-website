"use client";

import Link from "next/link";
import { useState } from "react";
import { TelemkoLogo } from "./TelemkoLogo";
import { LoginModal } from "./LoginModal";
import { SocialLinks } from "./SocialLinks";
import { PRODUCTS_DATA } from "@/content/products";
import { SERVICES_DATA } from "@/content/services";
import { FOOTER_CONTENT, FOOTER_LABELS } from "@/content/footer";

export function Footer() {
  const [loginOpen, setLoginOpen] = useState(false);

  return (
    <>
      <footer className="border-t border-white/10 bg-[#1a1f26] text-white">
        <div className="mx-auto max-w-[1360px] px-6 pt-7 pb-5 lg:px-10 lg:pt-8 lg:pb-5">
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:flex lg:items-start lg:justify-between lg:gap-10">
            {/* Brand column */}
            <div className="lg:max-w-[360px]">
              <Link href="/" aria-label={FOOTER_LABELS.brandHomeAriaLabel} className="inline-block">
                <TelemkoLogo variant="light" />
              </Link>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/65">
                {FOOTER_CONTENT.description}
              </p>
              <p className="mt-4 font-mono text-xs uppercase tracking-[0.14em] text-[#ff7a7f]">
                {FOOTER_CONTENT.tagline}
              </p>
              
            </div>

            {/* Products column */}
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                <Link
                  href="/products"
                  className="transition-colors hover:text-[#ff7a7f]"
                >
                  {FOOTER_CONTENT.productsHeading}
                </Link>
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
                {PRODUCTS_DATA.map((product) => (
                  <li key={product.slug}>
                    <Link
                      href={`/products/${product.slug}`}
                      className="transition-colors hover:text-[#ff7a7f]"
                    >
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services column */}
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                <Link
                  href="/services"
                  className="transition-colors hover:text-[#ff7a7f]"
                >
                  {FOOTER_CONTENT.servicesHeading}
                </Link>
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
                {SERVICES_DATA.map((service) => (
                  <li key={service.id}>
                    <Link
                      href={`/services/${service.id}`}
                      className="transition-colors hover:text-[#ff7a7f]"
                    >
                      {service.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company column */}
            <div>
              <h3 className="text-lg font-bold tracking-tight text-white">
                {FOOTER_CONTENT.companyHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-[15px] text-white/70">
                <li>
                  <Link
                    href="/about"
                    className="transition-colors hover:text-[#ff7a7f]"
                  >
                    {FOOTER_CONTENT.aboutUsLabel}
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setLoginOpen(true)}
                    className="cursor-pointer transition-colors hover:text-[#ff7a7f]"
                  >
                    {FOOTER_CONTENT.loginLabel}
                  </button>
                </li>
                <li>
                  <Link
                    href="/quote#quote"
                    className="transition-colors hover:text-[#ff7a7f]"
                  >
                    {FOOTER_CONTENT.quoteLabel}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/contact#contact"
                    className="transition-colors hover:text-[#ff7a7f]"
                  >
                    {FOOTER_CONTENT.contactLabel}
                  </Link>
                </li>
                <li>
                  <Link
                    href="/career"
                    className="transition-colors hover:text-[#ff7a7f]"
                  >
                    Career
                  </Link>
                </li>
              </ul>
            </div>
            
          </div>

          <div className="mt-6 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-4 text-[15px] text-white/70 sm:flex-row sm:items-center">
            <SocialLinks />
            <p>{FOOTER_CONTENT.copyright}</p>
            
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <Link
                href="/privacy-policy"
                className="transition-colors hover:text-[#ff7a7f]"
              >
                {FOOTER_CONTENT.privacyLabel}
              </Link>
              
              <Link
                href="/terms-of-service"
                className="transition-colors hover:text-[#ff7a7f]"
              >
                {FOOTER_CONTENT.termsLabel}
              </Link>
              <Link
                href="/cookie-policy"
                className="transition-colors hover:text-[#ff7a7f]"
              >
                {FOOTER_CONTENT.cookieLabel}
              </Link>
            </div>
          </div>
        </div>
      </footer>

      <LoginModal open={loginOpen} onClose={() => setLoginOpen(false)} />
    </>
  );
}
