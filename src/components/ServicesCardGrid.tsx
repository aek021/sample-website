"use client";

import { useState } from "react";
import { SERVICES_DATA } from "@/data/services";
import { EditorialCard } from "./EditorialCard";
import { DetailModal } from "./DetailModal";

export function ServicesCardGrid() {
  const [modalIndex, setModalIndex] = useState<number | null>(null);

  return (
    <>
      <section className="bg-surface pt-8 pb-16 lg:pt-10 lg:pb-20">
        <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {SERVICES_DATA.map((service, idx) => (
              <EditorialCard
                key={service.id}
                id={service.id}
                title={service.title}
                description={service.description}
                image={service.image}
                imageAlt={service.imageAlt}
                href="/contact#contact"
                useEnhancedFilter={service.useEnhancedFilter}
                onKnowMore={() => setModalIndex(idx)}
              />
            ))}
          </div>
        </div>
      </section>

      <DetailModal
        items={SERVICES_DATA}
        activeIndex={modalIndex}
        onClose={() => setModalIndex(null)}
        onSelectIndex={(index) => setModalIndex(index)}
      />
    </>
  );
}
