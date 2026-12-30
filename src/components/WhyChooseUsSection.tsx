interface ReasonItem {
  title: string;
  description: string;
  badge?: string;
  icon: React.ReactNode;
}

const REASONS: ReasonItem[] = [
  {
    title: "Custom Software to fulfill each client’s unique need",
    description:
      "Tailored dashboards, alerts, and reporting built around how your transport business operates.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M8 9l-3 3 3 3M16 9l3 3-3 3M13.5 6.5l-3 11"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "99.8% build quality of our hardware",
    badge: "99.8%",
    description:
      "European-manufactured tracking devices built to withstand continuous commercial fleet duty.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="6" y="6" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    title: "99.9% server uptime",
    badge: "99.9%",
    description:
      "Always-on infrastructure so your vehicles and assets stay visible whenever you need them.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <rect x="4" y="14" width="16" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="8" cy="7" r="1" fill="currentColor" />
        <circle cx="8" cy="17" r="1" fill="currentColor" />
      </svg>
    ),
  },
  {
    title: "A Proven Track Record",
    description:
      "Trusted by fleet managers and transport operators to keep vehicles under complete control.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 17l5-5 4 4 7-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M16 8h4v4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    title: "Life-time Product Support",
    description:
      "Long-term assistance from our dedicated technical specialists across every deployment.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 13a8 8 0 0116 0v3a2 2 0 01-2 2h-1.5v-5H20M4 13h3.5v5H6a2 2 0 01-2-2v-3z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Satisfaction Guaranteed",
    description:
      "Focused on measurable fleet value, dependable service, and lasting customer trust.",
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M9 12l2 2 4-4.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
];

export function WhyChooseUsSection() {
  return (
    <section
      id="why-choose-us"
      className="border-y border-border bg-surface py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-end">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Why Telemko
            </p>
            <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
              Why Choose Us?
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-muted sm:text-base">
            Telemko is dedicated to providing clients with exceptional quality
            products and best customer service. We help our clients to maximize
            profit in their transport business and keep all their vehicles under
            control.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {REASONS.map((item) => (
            <article
              key={item.title}
              className="group rounded-md border border-border bg-background p-7 transition-all hover:border-brand/45 hover:shadow-[0_14px_40px_-24px_rgba(0,82,236,0.3)]"
            >
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-[4px] bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  {item.icon}
                </div>
                {item.badge && (
                  <span className="font-mono text-2xl font-bold tracking-tight text-brand">
                    {item.badge}
                  </span>
                )}
              </div>

              <h3 className="mt-5 text-[17px] font-bold leading-snug tracking-tight text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
