import {
  SOLUTIONS_DATA,
  SOLUTIONS_SECTION_CONTENT,
} from "@/content/solutions";
import { EditorialCard } from "./EditorialCard";

interface SolutionsSectionProps {
  surface?: "white" | "muted";
}

export function SolutionsSection({
  surface = "muted",
}: SolutionsSectionProps) {
  return (
    <section
      id={SOLUTIONS_SECTION_CONTENT.id}
      className={`scroll-mt-20 py-20 lg:py-24 ${
        surface === "muted"
          ? "border-y border-border bg-surface"
          : "bg-background"
      }`}
    >
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            {SOLUTIONS_SECTION_CONTENT.eyebrow}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
            {SOLUTIONS_SECTION_CONTENT.heading}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-4">
          {SOLUTIONS_DATA.map((solution) => (
            <EditorialCard
              key={solution.slug}
              id={solution.slug}
              title={solution.title}
              description={solution.description}
              image={solution.image}
              imageAlt={solution.imageAlt}
              href={`/solutions/${solution.slug}`}
              ctaLabel={solution.ctaLabel}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
