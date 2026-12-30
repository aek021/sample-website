import Image from "next/image";

interface ProductItem {
  id: string;
  name: string;
  badge: string;
  tagline: string;
  description: string;
  image: string;
  imageAlt: string;
  imageMode: "cover" | "contain-light";
  specs: string[];
}

const PRODUCTS: ProductItem[] = [
  {
    id: "product-hardware",
    name: "Hardware",
    badge: "99.8% Quality · Made in EU",
    tagline: "99.8% Product quality, Made in EU",
    description:
      "Durable European-manufactured GPS/GLONASS/GSM tracking terminals engineered for commercial fleets, heavy vehicles, and continuous asset monitoring.",
    image: "/images/ruptela-hero.jpg",
    imageAlt: "European-made Ruptela Model FM-Eco4 GPS tracker hardware",
    imageMode: "cover",
    specs: ["Made in Lithuania (EU)", "GPS / GLONASS / GSM", "12/24V DC"],
  },
  {
    id: "product-software",
    name: "Software",
    badge: "99.9% Server Uptime",
    tagline: "Proactive and Customer adjustable",
    description:
      "Proactive and customer-adjustable fleet monitoring software tailored to each client's unique workflow, alerts, routing, and real-time reporting needs.",
    image: "/images/gps-pinout.jpg",
    imageAlt: "Telemetry pinout and fleet software integration interface",
    imageMode: "cover",
    specs: ["Custom Workflows", "Proactive Alerts", "Real-Time Tracking"],
  },
  {
    id: "product-accessories",
    name: "Accessories",
    badge: "Basic to Advance",
    tagline: "Analytics and compression from basic to advance",
    description:
      "Analytics and data-compression accessories ranging from basic installation kits to advanced telemetry sensors, I/O modules, and peripheral interfaces.",
    image: "/parts3.jpg",
    imageAlt: "Vehicle parts, brake caliper, filter, and telemetry accessories",
    imageMode: "contain-light",
    specs: ["DIN1–DIN4 / AIN1–AIN2", "Telemetry Sensors", "Peripheral Support"],
  },
];

export function ProductsSection() {
  return (
    <section
      id="products"
      className="border-y border-border bg-surface py-20 lg:py-24 scroll-mt-20"
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
              Products
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
              Hardware, Software &amp; Accessories built to work together.
            </h2>
          </div>
          <a
            href="#contact"
            className="text-sm font-semibold text-brand transition-colors hover:text-brand-hover"
          >
            Request full catalog →
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {PRODUCTS.map((product) => {
            const isLight = product.imageMode === "contain-light";
            return (
              <article
                key={product.id}
                id={product.id}
                className="flex scroll-mt-24 flex-col overflow-hidden rounded-md border border-border bg-background transition-shadow hover:shadow-[0_18px_45px_-28px_rgba(6,19,43,0.28)]"
              >
                <div
                  className={`relative h-56 w-full overflow-hidden border-b border-border/60 ${
                    isLight ? "bg-white" : "bg-[#101827]"
                  }`}
                >
                  <Image
                    src={product.image}
                    alt={product.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className={
                      isLight
                        ? "object-contain p-4 transition-transform duration-500 hover:scale-105"
                        : "hardware-photo-card object-cover object-center transition-transform duration-500 hover:scale-105"
                    }
                  />
                  <span className="absolute top-3 left-3 rounded-[3px] bg-navy/90 px-2.5 py-1 font-mono text-[10px] font-medium uppercase tracking-wider text-white backdrop-blur-xs">
                    {product.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-xl font-bold tracking-tight text-foreground">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-brand">
                    {product.tagline}
                  </p>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                    {product.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 border-t border-border pt-4">
                    {product.specs.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-[3px] bg-surface px-2.5 py-1 font-mono text-[11px] font-medium text-foreground/80"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>

                  <a
                    href="#contact"
                    className="mt-5 inline-flex h-10 w-full items-center justify-center rounded-[4px] bg-brand text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
                  >
                    Click here to find all the details
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
