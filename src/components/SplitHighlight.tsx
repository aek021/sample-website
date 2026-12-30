import Image from "next/image";

const SPECS = [
  { label: "Origin", value: "Made in Lithuania (EU)" },
  { label: "Positioning", value: "GPS / GLONASS / GSM" },
  { label: "Power Input", value: "12 / 24V DC · Chassis" },
  { label: "I/O Channels", value: "DIN1–4 · AIN1–2 · OUT" },
];

export function SplitHighlight() {
  return (
    <section
      id="specifications"
      className="grid w-full grid-cols-1 lg:grid-cols-2"
    >
      {/* Left: Crisp studio automotive parts photography matching reference 1 split layout */}
      <div className="relative min-h-[340px] overflow-hidden bg-[#1e2329] lg:min-h-[460px]">
        <Image
          src="/parts.jpg"
          alt="Vehicle mechanical components and telemetry-compatible fleet hardware"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover object-center brightness-[0.88] contrast-[1.06]"
        />
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06132b]/82 via-[#06132b]/18 to-transparent"
          aria-hidden="true"
        />
        <div className="absolute right-6 bottom-6 left-6 flex flex-wrap items-center justify-between gap-3">
          <div className="rounded-[4px] border border-white/15 bg-navy/85 px-4 py-2.5 backdrop-blur-xs">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/65">
              Featured Hardware
            </p>
            <p className="mt-0.5 text-sm font-semibold text-white">
              Ruptela · Model FM-Eco4
            </p>
          </div>
          <span className="rounded-[4px] bg-brand px-3 py-1.5 font-mono text-[11px] font-medium text-white">
            CE · E26 Certified
          </span>
        </div>
      </div>

      {/* Right: Deep midnight navy content block matching bottom-right edge of reference 1 */}
      <div className="flex flex-col justify-center bg-navy px-6 py-16 text-white sm:px-12 lg:px-16 lg:py-20">
        <div className="max-w-lg">
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#6aa3ff]">
            Telemko
          </p>
          <h2 className="mt-3 text-3xl font-bold leading-tight tracking-[-0.02em] sm:text-4xl">
            Welcome To Telemko 
          </h2>
          <p className="mt-4 text-[15px] leading-relaxed text-white/75">
            Every Telemko GPS tracker is engineered in Europe for continuous
            telematics accuracy, resilient vehicle power handling, and clear
            real-time insight across your entire fleet.
          </p>

          
          <div className="mt-8">
            <a
              href="#contact"
              className="inline-flex h-11 items-center justify-center rounded-[4px] bg-brand px-6 text-sm font-semibold text-white transition-colors hover:bg-brand-hover"
            >
              Request a Call
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
