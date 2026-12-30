"use client";

import { useState } from "react";
import {
  CASE_STUDIES_DATA,
  CASE_STUDY_CATEGORIES,
  type CaseStudyCategory,
} from "@/data/case-studies";
import { EditorialCard } from "./EditorialCard";

type FilterValue = "All" | CaseStudyCategory;

export function CaseStudiesGrid() {
  const [activeCategory, setActiveCategory] = useState<FilterValue>("All");

  const filteredStudies =
    activeCategory === "All"
      ? CASE_STUDIES_DATA
      : CASE_STUDIES_DATA.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-surface pt-8 pb-16 lg:pt-10 lg:pb-20">
      <div className="mx-auto max-w-[1360px] px-6 lg:px-10">
        {/* Category filter bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border pb-6">
          <div
            className="flex flex-wrap items-center gap-2.5"
            role="tablist"
            aria-label="Filter case studies by category"
          >
            {CASE_STUDY_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "All"
                  ? CASE_STUDIES_DATA.length
                  : CASE_STUDIES_DATA.filter((item) => item.category === category)
                      .length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`inline-flex h-10 items-center gap-2 rounded-[5px] border px-4 text-sm font-semibold transition-colors ${
                    isActive
                      ? "border-brand bg-brand text-white"
                      : "border-border-strong bg-white text-foreground hover:border-brand/50 hover:text-brand"
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`rounded px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? "bg-white/20 text-white"
                        : "bg-surface text-muted"
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-muted">
            Showing {filteredStudies.length} of {CASE_STUDIES_DATA.length} case
            studies
          </p>
        </div>

        {/* Card-shaped grid matching EditorialCard standard */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {filteredStudies.map((study) => (
            <EditorialCard
              key={study.slug}
              id={study.slug}
              title={study.title}
              description={study.description}
              image={study.image}
              imageAlt={study.imageAlt}
              href={`/case-studies/${study.slug}`}
              useEnhancedFilter={study.useEnhancedFilter}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
