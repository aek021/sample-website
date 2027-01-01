"use client";

import Image from "next/image";
import { useState } from "react";

import { CONTACT_CONTENT, CONTACT_IMAGES } from "@/content/contact";
import { SocialLinks } from "./SocialLinks";

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <section
      id={CONTACT_CONTENT.id}
      className="relative isolate overflow-hidden border-t border-border bg-navy py-20 text-white lg:py-24 scroll-mt-[86px]"
    >
      {/* Subtle dark automotive parts texture behind the midnight navy contact section */}
      <Image
        src={CONTACT_IMAGES.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-[0.14] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1b2027]/94 via-[#232933]/90 to-[#331a1c]/88"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-center lg:px-10">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
            {CONTACT_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] sm:text-4xl">
            {CONTACT_CONTENT.heading}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
            {CONTACT_CONTENT.description}
          </p>

          <dl className="mt-8 space-y-4 border-t border-white/12 pt-6 text-sm">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#ff7a7f]">
                {CONTACT_CONTENT.addressLabel}
              </dt>
              <dd className="mt-2 space-y-1.5 text-white/90">
                <p>
                  <span className="font-semibold text-white">
                    {CONTACT_CONTENT.phoneLabel}:{" "}
                  </span>
                  {CONTACT_CONTENT.phones.map((item, idx) => (
                    <span key={item.href}>
                      {idx > 0 && ", "}
                      <a
                        href={item.href}
                        className="transition-colors hover:text-[#ff7a7f]"
                      >
                        {item.label}
                      </a>
                    </span>
                  ))}
                </p>
                <p>
                  <span className="font-semibold text-white">
                    {CONTACT_CONTENT.emailLabel}:{" "}
                  </span>
                  <a
                    href={`mailto:${CONTACT_CONTENT.email}`}
                    className="transition-colors hover:text-[#ff7a7f]"
                  >
                    {CONTACT_CONTENT.email}
                  </a>
                </p>
                <p>
                  <span className="font-semibold text-white">
                    {CONTACT_CONTENT.officeLabel}:{" "}
                  </span>
                  <span>{CONTACT_CONTENT.officeAddress}</span>
                </p>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/55">
                {CONTACT_CONTENT.standardLabel}
              </dt>
              <dd className="mt-0.5 font-medium text-white">
                {CONTACT_CONTENT.standardValue}
              </dd>
            </div>
          </dl>

          <SocialLinks variant="cards" className="mt-7" />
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
                {CONTACT_CONTENT.thankYou}, {name}.
              </h3>
              <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted">
                {CONTACT_CONTENT.thankYouBodyBefore}{" "}
                <span className="font-medium text-foreground">{email}</span>{" "}
                {CONTACT_CONTENT.thankYouBodyJoin}{" "}
                <span className="font-medium text-foreground">{phone}</span>{" "}
                {CONTACT_CONTENT.thankYouBodyAfter}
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
                {CONTACT_CONTENT.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="contact-name" className="mb-1.5 block text-xs font-semibold text-foreground">
                  {CONTACT_CONTENT.form.nameLabel}
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={CONTACT_CONTENT.form.namePlaceholder}
                  className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="mb-1.5 block text-xs font-semibold text-foreground">
                    {CONTACT_CONTENT.form.emailLabel}
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={CONTACT_CONTENT.form.emailPlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="mb-1.5 block text-xs font-semibold text-foreground">
                    {CONTACT_CONTENT.form.phoneLabel}
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={CONTACT_CONTENT.form.phonePlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-background px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-1.5 block text-xs font-semibold text-foreground">
                  {CONTACT_CONTENT.form.messageLabel}
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={CONTACT_CONTENT.form.messagePlaceholder}
                  className="w-full resize-none rounded-[4px] border border-border-strong bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-[4px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {CONTACT_CONTENT.form.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}