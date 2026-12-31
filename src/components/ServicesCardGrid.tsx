import { SERVICES_DATA } from "@/content/services";
import { EditorialCard } from "./EditorialCard";

export function ServicesCardGrid() {
  return (
    <section className="bg-surface pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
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
