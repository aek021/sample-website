interface SolutionItem {
  title: string;
  description: string;
  icon: React.ReactNode;
}

const SOLUTIONS: SolutionItem[] = [
  {
    title: "Fleet Monitoring and Control",
    description:
      "Real-time information on vehicle, driver and cargo enables transport owners to make better decisions that contribute to business growth and success.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="2.5" y="6" width="13" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        <path d="M15.5 9.5h3.2l2.8 3.2V16h-6V9.5z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        <circle cx="7" cy="17.5" r="2" fill="var(--background)" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="18" cy="17.5" r="2" fill="var(--background)" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    title: "Fuel Monitoring and Control",
    description: "Monitor your fuel tank and prevent fuel theft.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M5 20V5.5A1.5 1.5 0 016.5 4h7A1.5 1.5 0 0115 5.5V20M3.5 20h13M8 8h4M15 9h2a1.5 1.5 0 011.5 1.5V16a1.5 1.5 0 003 0v-6l-2.5-2.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Eco Drive",
    description:
      "Bad driving habits affect the vehicle causing financial loss. Monitor and improve your drivers.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 20a8 8 0 118-8"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M12 12l4-4M13.5 19.5c2.5 0 5-2 5.5-5.5-3.5.5-5.5 3-5.5 5.5z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    title: "Vehicle and Cargo Security",
    description:
      "Improve the security of your vehicle with our vehicle sensors and keep it under watch.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3l7 3v5.5c0 4.6-3 8.1-7 9.5-4-1.4-7-4.9-7-9.5V6l7-3z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <rect x="9.5" y="10.5" width="5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.6" />
        <path d="M10.5 10.5V9a1.5 1.5 0 013 0v1.5" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    ),
  },
];

export function SolutionsSection() {
  return (
    <section
      id="solutions"
      className="border-y border-border bg-surface py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Solutions
            </p>
            <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
              Targeted control across every vehicle, driver, and load.
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-muted">
            Practical telematics solutions designed to protect assets, curb
            unnecessary costs, and improve driver accountability.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.title}
              className="group flex flex-col justify-between rounded-md border border-border bg-background p-7 transition-all hover:border-brand/45 hover:shadow-[0_16px_42px_-26px_rgba(0,82,236,0.3)] sm:p-8"
            >
              <div>
                <div className="flex h-12 w-12 items-center justify-center rounded-[4px] bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                  {solution.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold tracking-tight text-foreground">
                  {solution.title}
                </h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-muted">
                  {solution.description}
                </p>
              </div>

              <div className="mt-7">
                <a
                  href="#contact"
                  className="inline-flex h-10 items-center gap-2 rounded-[4px] bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                >
                  <span>Read more</span>
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="transition-transform group-hover:translate-x-0.5"
                  >
                    <path
                      d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
