"use client";

import { useMemo, useState } from "react";

type MarketplaceItem = {
  name: string;
  category: string;
  industry: string;
  framework: string;
  description: string;
  price: string;
};

type MarketplaceFiltersProps = {
  items: MarketplaceItem[];
};

const allLabel = "All";

export function MarketplaceFilters({ items }: MarketplaceFiltersProps) {
  const [industry, setIndustry] = useState(allLabel);
  const [framework, setFramework] = useState(allLabel);

  const industries = useMemo(
    () => [allLabel, ...Array.from(new Set(items.map((item) => item.industry)))],
    [items]
  );
  const frameworks = useMemo(
    () => [allLabel, ...Array.from(new Set(items.map((item) => item.framework)))],
    [items]
  );

  const filteredItems = useMemo(
    () =>
      items.filter((item) => {
        const matchesIndustry = industry === allLabel || item.industry === industry;
        const matchesFramework = framework === allLabel || item.framework === framework;
        return matchesIndustry && matchesFramework;
      }),
    [framework, industry, items]
  );

  return (
    <section className="space-y-5">
      <div className="section-card rounded-2xl p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-2">
          <label className="space-y-2 text-sm text-primary">
            <span>Filter by Industry</span>
            <select
              value={industry}
              onChange={(event) => setIndustry(event.target.value)}
              className="field-control"
            >
              {industries.map((option) => (
                <option key={option} className="bg-slate-900">
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label className="space-y-2 text-sm text-primary">
            <span>Filter by Framework</span>
            <select
              value={framework}
              onChange={(event) => setFramework(event.target.value)}
              className="field-control"
            >
              {frameworks.map((option) => (
                <option key={option} className="bg-slate-900">
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {filteredItems.map((item) => (
          <article key={`${item.name}-${item.framework}`} className="section-card rounded-2xl p-5">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="chip-accent rounded-full px-2 py-1">
                {item.industry}
              </span>
              <span className="chip-violet rounded-full px-2 py-1">
                {item.framework}
              </span>
              <span className="chip-neutral rounded-full px-2 py-1">
                {item.category}
              </span>
            </div>
            <h3 className="mt-4 text-lg font-semibold text-primary">{item.name}</h3>
            <p className="mt-2 text-sm text-muted">{item.description}</p>
            <p className="accent-text-strong mt-4 text-sm font-semibold">{item.price}</p>
            <button
              type="button"
              className="mt-4 outline-button px-4 py-2 text-sm"
            >
              Preview Template
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
