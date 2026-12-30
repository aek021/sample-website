import Link from "next/link";
import { TelemkoLogo } from "./TelemkoLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040d1f] text-white">
      <div className="mx-auto max-w-[1360px] px-6 py-14 lg:px-10">
        <div className="grid grid-cols-2 gap-10 md:grid-cols-[1.6fr_1fr_1fr_1.1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" aria-label="Telemko home">
              <TelemkoLogo variant="light" />
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Best quality GPS trackers, made in Europe for reliable vehicle and
              mission-critical asset monitoring.
            </p>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#6aa3ff]">
              99.8% Hardware · 99.9% Uptime
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li><Link href="/" className="transition-colors hover:text-white">Home</Link></li>
              <li><Link href="/services" className="transition-colors hover:text-white">Services</Link></li>
              <li><Link href="/products" className="transition-colors hover:text-white">Products</Link></li>
              <li><Link href="/case-studies" className="transition-colors hover:text-white">Case Studies</Link></li>
              <li><Link href="/about" className="transition-colors hover:text-white">About us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Products
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li><Link href="/products/hardware" className="transition-colors hover:text-white">Hardware</Link></li>
              <li><Link href="/products/software" className="transition-colors hover:text-white">Software</Link></li>
              <li><Link href="/products/accessories" className="transition-colors hover:text-white">Accessories</Link></li>
              <li><Link href="/services#professional-installation" className="transition-colors hover:text-white">Installation</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/65">
              <li><Link href="/contact#contact" className="transition-colors hover:text-white">Contact us</Link></li>
              <li><a href="mailto:info@telemko.com" className="transition-colors hover:text-white">info@telemko.com</a></li>
              <li><span className="text-white/55">24/7 Customer Support</span></li>
              <li><span className="text-white/55">CE / E26 Certified (EU)</span></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 Telemko — Monitoring Assets. All Rights Reserved.</p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/contact#contact" className="transition-colors hover:text-white">
              Terms of Service
            </Link>
            <Link href="/contact#contact" className="transition-colors hover:text-white">
              Privacy Policy
            </Link>
            <Link href="/contact#contact" className="transition-colors hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
