"use client";

import Image from "next/image";
import { useState } from "react";

export function ContactSection() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [fleetSize, setFleetSize] = useState("1–25 vehicles");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="relative isolate overflow-hidden border-t border-border bg-navy py-20 text-white lg:py-24 scroll-mt-20"
    >
      {/* Subtle dark automotive parts texture behind the midnight navy contact section */}
      <Image
        src="/demo parts.jpg"
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-[0.14] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-navy/92 via-navy/88 to-[#0b2350]/90"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#6aa3ff]">
            Contact
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            Get full specifications &amp; pricing for your fleet.
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
            Speak directly with a Telemko specialist about European GPS trackers,
            installation wiring kits, and real-time asset monitoring deployments.
          </p>

          <dl className="mt-8 space-y-4 border-t border-white/12 pt-6 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                Sales &amp; Support
              </dt>
              <dd className="mt-0.5 font-medium text-white">info@telemko.com</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                Hardware Standard
              </dt>
              <dd className="mt-0.5 font-medium text-white">
                Made in Europe · GPS / GLONASS / GSM
              </dd>
            </div>
          </dl>
        </div>

        <div className="rounded-md bg-background p-7 text-foreground shadow-2xl sm:p-9">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                <svg width="22" height="22" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 10.5l3.5 3.5 7.5-8"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 text-xl font-bold text-foreground">
                Thank you, {name}.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                We received your inquiry for{" "}
                <span className="font-medium text-foreground">{fleetSize}</span>{" "}
                and will follow up at{" "}
                <span className="font-medium text-foreground">{email}</span> or{" "}
                <span className="font-medium text-foreground">{phone}</span> shortly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubmitted(false);
                  setName("");
                  setPhone("");
                  setEmail("");
                  setMessage("");
                }}
                className="mt-6 inline-flex h-10 items-center justify-center rounded-[4px] border border-border-strong px-5 text-sm font-semibold text-foreground hover:bg-surface"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-foreground">
                  Full Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Carter"
                  className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-foreground">
                    Phone Number
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+977 9876543210"
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-foreground">
                    Work Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-fleet" className="mb-1.5 block text-xs font-semibold text-foreground">
                  Estimated Fleet / Asset Count
                </label>
                <select
                  id="contact-fleet"
                  value={fleetSize}
                  onChange={(e) => setFleetSize(e.target.value)}
                  className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground focus:border-brand focus:outline-none"
                >
                  <option value="1–25 vehicles">1–25 vehicles</option>
                  <option value="26–100 vehicles">26–100 vehicles</option>
                  <option value="100–500 assets">100–500 assets</option>
                  <option value="500+ enterprise fleet">500+ enterprise fleet</option>
                </select>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-foreground">
                  Project Details
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us about your vehicles, equipment, or tracking requirements..."
                  className="w-full resize-none rounded-[4px] border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Send inquiry
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
