"use client";

import { useMemo, useState } from "react";

const baseByPackage: Record<string, number> = {
  Starter: 4200,
  Growth: 8900,
  Enterprise: 16500,
};

const automationByLevel: Record<string, number> = {
  Basic: 1,
  Advanced: 1.35,
  "AI-First": 1.7,
};

export function PricingCalculator() {
  const [packageTier, setPackageTier] = useState<keyof typeof baseByPackage>("Growth");
  const [automationLevel, setAutomationLevel] =
    useState<keyof typeof automationByLevel>("Advanced");
  const [pages, setPages] = useState(8);

  const estimate = useMemo(() => {
    const base = baseByPackage[packageTier];
    const automationMultiplier = automationByLevel[automationLevel];
    const pageCost = pages * 120;
    return Math.round((base + pageCost) * automationMultiplier);
  }, [automationLevel, packageTier, pages]);

  return (
    <section className="section-card rounded-3xl p-6 md:p-8">
      <h3 className="text-2xl font-semibold tracking-tight text-primary">
        Interactive Pricing Calculator
      </h3>
      <p className="mt-2 text-sm text-muted">
        Use this quick estimator to model investment based on package scope,
        automation depth, and expected page count.
      </p>

      <div className="mt-6 grid gap-5 md:grid-cols-2">
        <label className="space-y-2 text-sm text-primary">
          <span>Package Tier</span>
          <select
            value={packageTier}
            onChange={(event) =>
              setPackageTier(event.target.value as keyof typeof baseByPackage)
            }
            className="field-control"
          >
            {Object.keys(baseByPackage).map((tier) => (
              <option key={tier} className="bg-slate-900">
                {tier}
              </option>
            ))}
          </select>
        </label>

        <label className="space-y-2 text-sm text-primary">
          <span>Automation Level</span>
          <select
            value={automationLevel}
            onChange={(event) =>
              setAutomationLevel(event.target.value as keyof typeof automationByLevel)
            }
            className="field-control"
          >
            {Object.keys(automationByLevel).map((level) => (
              <option key={level} className="bg-slate-900">
                {level}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mt-5 block space-y-2 text-sm text-primary">
        <span>Estimated Page Count: {pages}</span>
        <input
          type="range"
          min={4}
          max={40}
          value={pages}
          onChange={(event) => setPages(Number(event.target.value))}
          className="w-full accent-cyan-300"
        />
      </label>

      <div className="panel-accent mt-6 rounded-2xl p-5">
        <p className="accent-text text-xs uppercase tracking-[0.18em]">Estimated Investment</p>
        <p className="mt-2 text-3xl font-semibold text-primary">
          ${estimate.toLocaleString()}
        </p>
        <p className="mt-2 text-sm text-muted">
          Final quote depends on integrations, compliance requirements, and data complexity.
        </p>
      </div>
    </section>
  );
}
