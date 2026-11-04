"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

const categories = [
  "All",
  "Social Growth",
  "Design & Branding",
  "Viral Content",
  "Data & Analytics",
  "Search Engine Rank",
  "Paid Search",
  "Social Acquisition",
  "Web Engineering",
  "Direct Marketing",
  "Retention & CRM",
  "Influencer Growth",
  "B2B Acquisition",
  "Ecommerce Growth",
  "CRO & Funnels",
  "Local Search",
  "AI & Automation",
];

export default function ServicesDirectory({ services }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const filteredServices = useMemo(
    () =>
      activeCategory === "All"
        ? services
        : services.filter((service) => service.category === activeCategory),
    [activeCategory, services],
  );

  return (
    <>
      <div
        className="mb-8 flex gap-2 overflow-x-auto pb-3 lg:flex-wrap lg:justify-center"
        role="group"
        aria-label="Filter services by category"
      >
        {categories.map((category) => {
          const isActive = activeCategory === category;

          return (
            <button
              aria-pressed={isActive}
              className={`services-category-filter shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                isActive
                  ? "border-primary bg-primary"
                  : "border-border bg-light text-text hover:border-primary hover:text-primary"
              }`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>
      <p className="text-text-light mb-5 text-sm" aria-live="polite">
        Showing {filteredServices.length}{" "}
        {filteredServices.length === 1 ? "service" : "services"}
      </p>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filteredServices.map((service) => (
          <Link
            className="group border-border bg-light hover:border-primary/50 flex min-h-64 flex-col rounded-2xl border p-6 transition hover:-translate-y-1 hover:shadow-lg"
            href={`/services/${service.slug}`}
            key={service.slug}
          >
            <span
              className="bg-primary/10 mb-5 grid size-12 place-items-center rounded-xl text-2xl"
              aria-hidden="true"
            >
              {service.icon}
            </span>
            <span className="text-primary mb-2 text-xs font-bold tracking-wide uppercase">
              {service.category}
            </span>
            <h2 className="text-h5 group-hover:text-primary mb-3">
              {service.title}
            </h2>
            <p className="mb-6 flex-1">{service.summary}</p>
            <span className="text-primary mt-auto text-sm font-bold">
              Explore service <span aria-hidden="true">→</span>
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
