import { TelemkoLogo } from "./TelemkoLogo";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#040d1f] text-white">
      <div className="mx-auto max-w-[1360px] px-6 py-12 lg:px-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <a href="#home" aria-label="Telemko home">
              <TelemkoLogo variant="light" />
            </a>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-white/65">
              Best quality GPS trackers, made in Europe for reliable vehicle and
              mission-critical asset monitoring.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Navigation
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#products" className="hover:text-white">Products</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Products
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li><a href="#product-hardware" className="hover:text-white">Hardware</a></li>
              <li><a href="#product-software" className="hover:text-white">Software</a></li>
              <li><a href="#product-accessories" className="hover:text-white">Accessories</a></li>
              <li><a href="#specifications" className="hover:text-white">Specifications</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.12em] text-white/90">
              Support
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-white/65">
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
              <li><a href="#contact" className="hover:text-white">info@telemko.com</a></li>
              <li><a href="#specifications" className="hover:text-white">CE / E26 Certified</a></li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-2 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row sm:items-center">
          <p>© 2026 Telemko — Monitoring Assets. All rights reserved.</p>
          <p className="font-mono">Next.js · TypeScript · Tailwind CSS</p>
        </div>
      </div>
    </footer>
  );
}
