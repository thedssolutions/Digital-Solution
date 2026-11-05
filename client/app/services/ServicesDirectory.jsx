"use client";

import { useEffect, useMemo, useState } from "react";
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

export default function ServicesDirectory({ services: initialServices }) {
  const [services, setServices] = useState(initialServices);
  const [activeCategory, setActiveCategory] = useState("All");

  useEffect(() => {
    let active = true;
    fetch("/api/services")
      .then((response) => (response.ok ? response.json() : null))
      .then((payload) => {
        const nextServices = Array.isArray(payload)
          ? payload
          : payload?.services || payload?.data;
        if (active && Array.isArray(nextServices)) setServices(nextServices);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const filteredServices = useMemo(
    () =>
      activeCategory === "All"
        ? services
        : services.filter((service) => service.category === activeCategory),
    [activeCategory, services],
  );
  const availableCategories = useMemo(
    () => [
      ...new Set([
        ...categories,
        ...services.map((service) => service.category).filter(Boolean),
      ]),
    ],
    [services],
  );

  return (
    <>
      <div
        className="mb-8 flex gap-2 overflow-x-auto pb-3 lg:flex-wrap lg:justify-center"
        role="group"
        aria-label="Filter services by category"
      >
        {availableCategories.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              aria-pressed={isActive}
              className={`shrink-0 rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${isActive ? "border-primary bg-primary text-[#fff]" : "border-border bg-light text-text hover:border-primary hover:text-primary"}`}
              key={category}
              onClick={() => setActiveCategory(category)}
              type="button"
            >
              {category}
            </button>
          );
        })}
      </div>
      <div className="mb-5 flex items-center justify-between gap-3">
        <p className="text-text-light mb-0 text-sm" aria-live="polite">
          Showing {filteredServices.length}{" "}
          {filteredServices.length === 1 ? "service" : "services"}
        </p>
        <span className="text-text-light hidden text-xs sm:inline">
          Built around your goals
        </span>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {filteredServices.map((service) => (
          <Link
            className="group hover:border-primary relative isolate flex min-h-[340px] flex-col overflow-hidden rounded-[28px] border border-[color-mix(in_srgb,var(--ds-primary)_32%,transparent)] bg-[radial-gradient(ellipse_at_95%_8%,color-mix(in_srgb,var(--ds-violet)_24%,transparent),transparent_44%),radial-gradient(circle_at_14%_96%,color-mix(in_srgb,var(--ds-cyan)_10%,transparent),transparent_42%),var(--service-card-bg)] p-5 text-[#f8fbff] no-underline shadow-[0_14px_30px_rgb(3_12_30_/_18%)] transition-[transform,border-color,box-shadow] duration-[220ms] [--service-card-bg:#09162f] before:absolute before:inset-x-0 before:top-0 before:z-[-1] before:h-[7px] before:rounded-t-[28px] before:bg-[linear-gradient(90deg,var(--ds-primary),var(--ds-cyan))] before:content-[''] hover:-translate-y-1 hover:shadow-[0_20px_40px_color-mix(in_srgb,var(--ds-primary)_24%,transparent)] focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-[var(--ds-cyan)] sm:p-6 dark:text-white dark:shadow-[0_14px_30px_rgb(0_0_0_/_28%)] dark:[--service-card-bg:#121c32]"
            href={`/services/${service.slug}`}
            key={service.slug}
          >
            <span className="relative mb-2 block min-h-[105px]">
              <span className="mt-[10px] inline-flex max-w-[calc(100%-108px)] items-center gap-2 rounded-full bg-white/10 px-[11px] py-2 text-[0.64rem] leading-[1.2] font-extrabold tracking-[0.08em] text-[#a9d9ff] uppercase">
                <i
                  className="size-[7px] shrink-0 rounded-full bg-[var(--ds-cyan)]"
                  aria-hidden="true"
                />
                {service.category}
              </span>
              <span
                className="absolute top-[13px] right-0 grid size-[92px] place-items-center rounded-full border border-[color-mix(in_srgb,var(--ds-cyan)_72%,white)] bg-[radial-gradient(circle_at_35%_30%,color-mix(in_srgb,var(--ds-cyan)_90%,white),var(--ds-primary)_76%)] shadow-[0_8px_24px_color-mix(in_srgb,var(--ds-primary)_38%,transparent)] before:absolute before:inset-2 before:rounded-full before:border before:border-[rgb(255_255_255_/_76%)] before:content-[''] after:absolute after:inset-[17px] after:rounded-full after:border after:border-white/30 after:content-['']"
                aria-hidden="true"
              >
                <span className="z-10 text-[34px] drop-shadow-[0_2px_3px_rgb(0_0_0_/_16%)]">
                  {service.icon}
                </span>
              </span>
            </span>
            <h2 className="mt-0 mb-3 max-w-full text-[clamp(1.12rem,1.25vw,1.42rem)] leading-[1.18] font-[750] text-[#f8fbff] transition-colors duration-[180ms] group-hover:text-[color-mix(in_srgb,var(--ds-cyan)_72%,white)] dark:text-white">
              {service.title}
            </h2>
            <p className="mt-0 mb-[17px] line-clamp-3 min-h-[4.5em] text-[0.83rem] leading-[1.5] text-[#c2cee2] dark:text-[#b9c7de]">
              {service.summary}
            </p>
            <span
              className="mb-[17px] block h-px bg-[rgb(255_255_255_/_14%)] dark:bg-white/15"
              aria-hidden="true"
            />
            <span className="mb-[18px] block min-h-[1.45em] text-[1.05rem] leading-[1.35] font-extrabold text-[var(--ds-cyan)]">
              {service.price || "Custom quote"}
            </span>
            <span className="mt-auto flex items-center justify-between gap-3">
              <span className="inline-flex min-h-[39px] items-center gap-2 rounded-full bg-[var(--ds-primary)] px-[15px] text-[0.66rem] font-extrabold tracking-[0.04em] text-[#fff] transition-[background,transform] duration-[180ms] group-hover:translate-x-0.5 group-hover:bg-[var(--ds-violet)]">
                FULL DETAILS{" "}
                <i className="text-base not-italic" aria-hidden="true">
                  →
                </i>
              </span>
              <span
                className="grid size-[34px] place-items-center rounded-full border-[1.5px] border-[color-mix(in_srgb,var(--ds-cyan)_65%,white)] text-[1.25rem] font-light text-[#a9d9ff] transition-[transform,background] duration-[180ms] group-hover:rotate-90 group-hover:bg-[color-mix(in_srgb,var(--ds-cyan)_20%,transparent)]"
                aria-hidden="true"
              >
                +
              </span>
            </span>
          </Link>
        ))}
      </div>
      {filteredServices.length === 0 && (
        <p className="border-border bg-light text-text-light rounded-2xl border p-8 text-center">
          No services in this category yet.
        </p>
      )}
    </>
  );
}
