import Image from "next/image";
import Link from "next/link";

const PILLARS = [
  {
    title: "Software & Hardware",
    items: ["Made in Europe", "99.8% Build Quality", "Easy to Use"],
  },
  {
    title: "Connectivity & Support",
    items: [
      "Lifetime Support",
      "Installed by trained professionals",
      "Hassle-free customer support",
    ],
  },
];

const PROMISE_VALUES = [
  "Reliability",
  "Exceptional Customer Service",
  "World Class Quality",
];

export function AboutSection({ compactTop = false }: { compactTop?: boolean }) {
  return (
    <section
      id="about"
      className={`border-t border-border bg-surface scroll-mt-20 ${
        compactTop ? "pt-8 pb-16 lg:pt-10 lg:pb-20" : "py-20 lg:py-24"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Top split */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              About Telemko
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              Redefine Logistics.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-muted">
              We are a telematics-based company delivering GPS tracking and
              real-time vehicle monitoring—helping businesses lower vehicle
              expenses, reduce risk, and increase revenue.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-muted">
              Our complete transport management solution works as one integrated
              system: European GPS hardware and accessories, real-time monitoring
              software, connectivity, and dedicated support.
            </p>

            {/* Hardware + Software + Accessories + Support = Full Solution diagram */}
            <div className="relative mt-7 aspect-[16/9] w-full max-w-md overflow-hidden">
              <Image
                src="/images/image.png"
                alt="Hardware plus Software plus Accessories plus Support equals Full Solution"
                fill
                sizes="(max-width: 1024px) 100vw, 448px"
                className="object-contain object-left mix-blend-multiply"
              />
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/contact#contact"
                className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
              >
                Contact our team
              </Link>
              <Link
                href="/products/hardware"
                className="inline-flex h-11 items-center justify-center rounded-[4px] border border-border-strong bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
              >
                Explore hardware
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            {/* Pure-white vehicle parts illustration seamlessly blended onto the section */}
            <div className="relative mx-auto aspect-[16/8] w-full max-w-xl overflow-hidden">
              <Image
                src="/parts 2.jpg"
                alt="Exploded vehicle silhouette assembled from precision automotive components"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                className="object-contain object-center mix-blend-multiply"
              />
            </div>

            {/* Software & Hardware / Connectivity & Support */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="rounded-[10px] border border-border bg-white p-6"
                >
                  <h3 className="text-base font-bold tracking-tight text-foreground">
                    {pillar.title}
                  </h3>
                  <ul className="mt-3.5 space-y-2 text-sm text-muted">
                    {pillar.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <svg
                          className="mt-0.5 h-4 w-4 shrink-0 text-brand"
                          viewBox="0 0 16 16"
                          fill="none"
                          aria-hidden="true"
                        >
                          <path
                            d="M3.5 8.5l3 3 6-6.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Short Mission & Promise strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="rounded-[10px] border border-border bg-white p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              Our Mission
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-foreground/90">
              “We support our customers to reduce costs, save time and improve
              their efficiency by providing integrated transport telematics
              solutions with exceptional customer experience.”
            </p>
          </div>

          <div className="rounded-[10px] border border-border bg-white p-7">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              Our Promise
            </p>
            <p className="mt-3 text-sm text-muted">
              Dedicated to delivering the best service focused on three core
              characteristics:
            </p>
            <div className="mt-4 flex flex-wrap gap-2.5">
              {PROMISE_VALUES.map((value) => (
                <span
                  key={value}
                  className="rounded-[5px] border border-brand/20 bg-brand-soft px-3 py-1.5 text-xs font-semibold text-brand"
                >
                  {value}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
