"use client";

import Image from "next/image";
import { useState } from "react";
import { QUOTE_CONTENT } from "@/content/quote";

export function QuoteSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [deviceName, setDeviceName] = useState("");
  const [quantity, setQuantity] = useState("1");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    const phoneRegex = /^\+?[0-9\s()-]{7,20}$/;
    if (!phoneRegex.test(phone.trim())) {
      setError("Please enter a valid phone number.");
      return;
    }

    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !deviceName.trim() ||
      !quantity.trim() ||
      !message.trim()
    ) {
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/quotes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          deviceName,
          quantity,
          message,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit quote request");
      }

      setSubmitted(true);
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setIsSubmitting(false);
    setError("");
    setFullName("");
    setEmail("");
    setPhone("");
    setDeviceName("");
    setQuantity("1");
    setMessage("");
  };

  return (
    <section
      id={QUOTE_CONTENT.id}
      className="relative isolate overflow-hidden border-t border-border bg-navy py-20 text-white lg:py-24 scroll-mt-[88px]"
    >
      <Image
        src={QUOTE_CONTENT.backgroundImage}
        alt=""
        fill
        sizes="100vw"
        aria-hidden="true"
        className="pointer-events-none object-cover object-center opacity-[0.14] mix-blend-luminosity"
      />
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#1b2027]/95 via-[#232933]/92 to-[#331a1c]/88"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto grid max-w-[1360px] grid-cols-1 gap-12 px-6 lg:grid-cols-[0.88fr_1.12fr] lg:items-center lg:px-10">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#ff7a7f]">
            {QUOTE_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
            {QUOTE_CONTENT.heading}
          </h2>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-white/75">
            {QUOTE_CONTENT.description}
          </p>

          <ul className="mt-7 space-y-2.5 text-sm text-white/80">
            {QUOTE_CONTENT.highlights.map((highlight) => (
              <li key={highlight} className="flex items-center gap-2.5">
                <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-[10px] bg-white p-7 text-foreground shadow-2xl sm:p-9">
          {submitted ? (
            <div className="py-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-brand-soft text-brand">
                <svg
                  width="22"
                  height="22"
                  viewBox="0 0 20 20"
                  fill="none"
                  aria-hidden="true"
                >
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
                {QUOTE_CONTENT.successTitle}
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted">
                {QUOTE_CONTENT.successBody}
              </p>
              <dl className="mx-auto mt-5 max-w-sm rounded-[6px] border border-border bg-surface p-4 text-left text-xs">
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-muted">{QUOTE_CONTENT.confirmationLabels.fullName}</dt>
                  <dd className="font-semibold text-foreground">{fullName}</dd>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-muted">{QUOTE_CONTENT.confirmationLabels.device}</dt>
                  <dd className="font-semibold text-foreground">{deviceName}</dd>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-muted">{QUOTE_CONTENT.confirmationLabels.quantity}</dt>
                  <dd className="font-semibold text-foreground">{quantity}</dd>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-muted">{QUOTE_CONTENT.confirmationLabels.email}</dt>
                  <dd className="font-semibold text-foreground">{email}</dd>
                </div>
                <div className="flex justify-between gap-2 py-1">
                  <dt className="text-muted">{QUOTE_CONTENT.confirmationLabels.phone}</dt>
                  <dd className="font-semibold text-foreground">{phone}</dd>
                </div>
              </dl>
              <button
                type="button"
                onClick={resetForm}
                className="mt-6 inline-flex h-10 cursor-pointer items-center justify-center rounded-[5px] border border-border-strong px-5 text-sm font-semibold text-foreground transition-colors hover:border-brand-hover hover:text-brand"
              >
                {QUOTE_CONTENT.sendAnotherLabel}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="quote-full-name"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  {QUOTE_CONTENT.form.fullNameLabel}
                </label>
                <input
                  id="quote-full-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder={QUOTE_CONTENT.form.fullNamePlaceholder}
                  className="h-11 w-full rounded-[4px] border border-border-strong bg-white px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="quote-email"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {QUOTE_CONTENT.form.emailLabel}
                  </label>
                  <input
                    id="quote-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={QUOTE_CONTENT.form.emailPlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-white px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="quote-phone"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {QUOTE_CONTENT.form.phoneLabel}
                  </label>
                  <input
                    id="quote-phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={QUOTE_CONTENT.form.phonePlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-white px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_140px]">
                <div>
                  <label
                    htmlFor="quote-device"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {QUOTE_CONTENT.form.deviceNameLabel}
                  </label>
                  <input
                    id="quote-device"
                    type="text"
                    list="quote-device-list"
                    required
                    value={deviceName}
                    onChange={(e) => setDeviceName(e.target.value)}
                    placeholder={QUOTE_CONTENT.form.deviceNamePlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-white px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                  <datalist id="quote-device-list">
                    {QUOTE_CONTENT.deviceSuggestions.map((device) => (
                      <option key={device} value={device} />
                    ))}
                  </datalist>
                </div>
                <div>
                  <label
                    htmlFor="quote-quantity"
                    className="mb-1.5 block text-xs font-semibold text-foreground"
                  >
                    {QUOTE_CONTENT.form.quantityLabel}
                  </label>
                  <input
                    id="quote-quantity"
                    type="number"
                    min={1}
                    required
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    placeholder={QUOTE_CONTENT.form.quantityPlaceholder}
                    className="h-11 w-full rounded-[4px] border border-border-strong bg-white px-3.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="quote-message"
                  className="mb-1.5 block text-xs font-semibold text-foreground"
                >
                  {QUOTE_CONTENT.form.messageLabel}
                </label>
                <textarea
                  id="quote-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={QUOTE_CONTENT.form.messagePlaceholder}
                  className="w-full resize-none rounded-[4px] border border-border-strong bg-white px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted/70 focus:border-brand focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-12 w-full cursor-pointer items-center justify-center rounded-[5px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                {QUOTE_CONTENT.form.submitLabel}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
