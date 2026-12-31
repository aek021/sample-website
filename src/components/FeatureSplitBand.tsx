export interface SplitFeatureItem {
  title: string;
  description: string;
}

interface FeatureSplitBandProps {
  heading: string;
  items: SplitFeatureItem[];
  surface?: "white" | "muted";
}

export function FeatureSplitBand({
  heading,
  items,
  surface = "white",
}: FeatureSplitBandProps) {
  return (
    <section
      className={`py-16 lg:py-24 ${
        surface === "muted"
          ? "border-t border-border bg-surface"
          : "border-t border-border bg-background"
      }`}
    >
      <div className="mx-auto grid max-w-[1360px] grid-cols-1 gap-10 px-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-16 lg:px-10">
        <div>
          <h2 className="max-w-md text-3xl font-bold leading-[1.14] tracking-[-0.025em] text-foreground sm:text-4xl lg:text-[42px]">
            {heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-x-10 gap-y-10 sm:grid-cols-2">
          {items.map((item) => (
            <div
              key={item.title}
              className="border-l-2 border-border-strong pl-5 transition-colors hover:border-brand"
            >
              <h3 className="text-[17px] font-bold leading-snug tracking-[-0.01em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-muted">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
