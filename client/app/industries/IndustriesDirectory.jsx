"use client";

import { useMemo, useState } from "react";
import Link from "next/link";

export default function IndustriesDirectory({ industries, categories }) {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All industries");

  const filteredIndustries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return industries.filter((industry) => {
      const matchesCategory =
        activeCategory === "All industries" ||
        industry.category === activeCategory;
      const searchable =
        `${industry.title} ${industry.category} ${industry.summary}`.toLowerCase();
      return (
        matchesCategory &&
        (!normalizedQuery || searchable.includes(normalizedQuery))
      );
    });
  }, [activeCategory, industries, query]);

  return (
    <>
      <section
        className="mb-[22px] rounded-[20px] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-[17px] shadow-[0_9px_28px_color-mix(in_srgb,var(--ds-strong)_5%,transparent)] max-[520px]:p-3"
        aria-label="Search and filter industries"
      >
        <label className="flex h-12 max-w-[580px] items-center gap-[11px] rounded-[13px] border border-[var(--ds-border)] bg-[color-mix(in_srgb,var(--ds-surface)_92%,var(--ds-primary))] px-[13px] text-[var(--ds-muted)] focus-within:border-[var(--ds-primary)] focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--ds-primary)_12%,transparent)]">
          <svg
            className="size-[19px] shrink-0 fill-none stroke-current [stroke-width:1.8] [stroke-linecap:round]"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle cx="10.8" cy="10.8" r="6.8" />
            <path d="m16 16 5 5" />
          </svg>
          <input
            type="search"
            className="w-full min-w-0 border-0 bg-transparent text-[0.88rem] text-[var(--ds-strong)] shadow-none outline-none placeholder:text-[var(--ds-muted)] [&::-webkit-search-cancel-button]:hidden"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search an industry..."
            aria-label="Search industries"
          />
          {query && (
            <button
              className="cursor-pointer border-0 bg-transparent text-[1.4rem] leading-none text-[var(--ds-muted)]"
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
            >
              ×
            </button>
          )}
        </label>
        <div className="mx-px mt-[17px] mb-[10px] flex justify-between gap-3 text-[0.67rem] font-[800] tracking-[0.08em] text-[var(--ds-muted)] uppercase max-[520px]:flex-col max-[520px]:items-start max-[520px]:gap-1">
          <span>FILTER BY SECTOR</span>
          <span className="font-[600] tracking-normal normal-case">
            {filteredIndustries.length} of {industries.length} industries
          </span>
        </div>
        <div
          className="flex flex-wrap gap-[7px]"
          role="group"
          aria-label="Filter industries by category"
        >
          {["All industries", ...categories].map((category) => {
            const active = activeCategory === category;
            return (
              <button
                type="button"
                key={category}
                aria-pressed={active}
                className={`min-h-[34px] rounded-full border px-3 text-[0.72rem] font-[650] transition-[border-color,color,background] duration-150 ${active ? "border-[var(--ds-primary)] bg-[var(--ds-primary)] [color:#fff] dark:[color:#081323]" : "border-[var(--ds-border)] bg-[var(--ds-surface)] text-[var(--ds-muted)] hover:border-[var(--ds-primary)] hover:text-[var(--ds-primary)]"}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      <div
        className="mx-px mt-0 mb-[13px] flex items-center justify-between gap-3 text-[0.78rem] text-[var(--ds-muted)]"
        aria-live="polite"
      >
        <span>
          Showing{" "}
          <strong className="text-[var(--ds-strong)]">
            {filteredIndustries.length}
          </strong>{" "}
          {filteredIndustries.length === 1 ? "industry" : "industries"}
        </span>
        {(query || activeCategory !== "All industries") && (
          <button
            className="cursor-pointer border-0 bg-transparent text-[0.78rem] font-[750] text-[var(--ds-primary)]"
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All industries");
            }}
          >
            Clear filters
          </button>
        )}
      </div>

      {filteredIndustries.length ? (
        <div className="grid grid-cols-4 gap-[15px] max-[1050px]:grid-cols-3 max-[760px]:grid-cols-2 max-[520px]:grid-cols-1">
          {filteredIndustries.map((industry) => (
            <Link
              className="group relative flex min-h-[246px] flex-col overflow-hidden rounded-[19px] border border-[var(--ds-border)] bg-[var(--ds-surface)] p-[17px] text-[var(--ds-text)] no-underline shadow-[0_5px_17px_color-mix(in_srgb,var(--ds-strong)_4%,transparent)] transition-[transform,border-color,box-shadow] duration-[180ms] before:pointer-events-none before:absolute before:inset-x-0 before:top-0 before:h-[3px] before:bg-[linear-gradient(90deg,var(--ds-primary),var(--ds-cyan))] before:opacity-0 before:transition-opacity before:content-[''] hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--ds-primary)_48%,var(--ds-border))] hover:shadow-[0_14px_30px_color-mix(in_srgb,var(--ds-primary)_11%,transparent)] hover:before:opacity-100 max-[520px]:min-h-[220px]"
              href={`/industries/${industry.slug}`}
              key={industry.slug}
            >
              <span className="mb-[14px] flex items-start justify-between">
                <span
                  className="grid size-[52px] place-items-center rounded-2xl border border-[color-mix(in_srgb,var(--ds-primary)_18%,var(--ds-border))] bg-[color-mix(in_srgb,var(--ds-primary)_9%,var(--ds-surface))] text-[1.65rem]"
                  aria-hidden="true"
                >
                  {industry.icon}
                </span>
                <span className="text-[0.69rem] font-[800] tracking-[0.08em] text-[color-mix(in_srgb,var(--ds-muted)_58%,transparent)]">
                  {industry.number}
                </span>
              </span>
              <span className="mb-[5px] text-[0.62rem] font-[800] tracking-[0.075em] text-[var(--ds-primary)] uppercase">
                {industry.category}
              </span>
              <h2 className="mb-[7px] text-[1.03rem] leading-[1.25] font-[760] text-[var(--ds-strong)]">
                {industry.title}
              </h2>
              <p className="mb-[14px] line-clamp-2 overflow-hidden text-[0.77rem] leading-[1.5] text-[var(--ds-muted)]">
                {industry.summary}
              </p>
              <span className="mt-auto flex items-center justify-between gap-2 border-t border-[var(--ds-border)] pt-[11px] text-[0.74rem] font-[750] text-[var(--ds-strong)]">
                Explore industry{" "}
                <i
                  className="text-base text-[var(--ds-primary)] not-italic transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                >
                  ↗
                </i>
              </span>
            </Link>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-dashed border-[var(--ds-border)] px-5 py-[42px] text-center">
          <span
            className="text-[2.2rem] text-[var(--ds-primary)]"
            aria-hidden="true"
          >
            ⌕
          </span>
          <h2 className="my-[10px] mb-1 text-[1.3rem] text-[var(--ds-strong)]">
            No matching industries
          </h2>
          <p className="text-[var(--ds-muted)]">
            Try another keyword or choose a different sector.
          </p>
          <button
            className="cursor-pointer border-0 bg-transparent text-[0.78rem] font-[750] text-[var(--ds-primary)]"
            type="button"
            onClick={() => {
              setQuery("");
              setActiveCategory("All industries");
            }}
          >
            Show all industries
          </button>
        </div>
      )}
    </>
  );
}
