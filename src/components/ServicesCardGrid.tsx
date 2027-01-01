import { SERVICES_DATA } from "@/content/services";
import { SERVICES_PAGE } from "@/content/servicesPage";
import { EditorialCard } from "./EditorialCard";

export function ServicesCardGrid() {
  return (
    <section className="bg-surface pt-16 pb-16 lg:pt-20 lg:pb-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        <div className="mb-12">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-brand">
            Services
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
            {SERVICES_PAGE.sectionTitle}
          </h2>
        </div>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
          {SERVICES_DATA.map((service) => (
            <EditorialCard
              key={service.id}
              id={service.id}
              title={service.title}
              description={service.description}
              image={service.image}
              imageAlt={service.imageAlt}
              href={`/services/${service.id}`}
              useEnhancedFilter={service.useEnhancedFilter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
