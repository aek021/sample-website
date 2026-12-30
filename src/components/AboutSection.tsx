import Image from "next/image";

const HIGHLIGHTS = [
  { value: "EU", label: "Manufactured in Lithuania" },
  { value: "12/24V", label: "Universal fleet power input" },
  { value: "99.9%", label: "Reliable server uptime" },
  { value: "GNSS", label: "GPS & GLONASS accuracy" },
];

export function AboutSection() {
  return (
    <section id="about" className="border-t border-border bg-surface py-20 lg:py-24 scroll-mt-20">
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 items-center gap-12 px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-10">
        <div>
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            About Telemko
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.02em] text-foreground sm:text-4xl">
            Trusted GPS tracking built on European engineering standards.
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Telemko specializes in dependable asset monitoring—pairing
            European-manufactured GPS/GLONASS/GSM tracking terminals with clean,
            actionable visibility for fleet managers, logistics operators, and
            equipment owners.
          </p>
          <p className="mt-4 text-[15px] leading-relaxed text-muted">
            Every deployment is built for durability, accurate telemetry, and
            straightforward installation across light vehicles, trucks, and
            mission-critical industrial machinery.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Contact our team
            </a>
            <a
              href="#products"
              className="inline-flex h-11 items-center justify-center rounded-[4px] border border-border-strong bg-background px-6 text-sm font-semibold text-foreground transition-colors hover:bg-surface"
            >
              Explore hardware
            </a>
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

          <div className="grid grid-cols-2 gap-4">
            {HIGHLIGHTS.map((item) => (
              <div
                key={item.label}
                className="rounded-md border border-border bg-background p-5 sm:p-6"
              >
                <p className="font-mono text-2xl font-bold tracking-tight text-brand sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1.5 text-sm font-medium text-muted">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
