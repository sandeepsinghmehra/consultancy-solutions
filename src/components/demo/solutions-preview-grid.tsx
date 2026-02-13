"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  Braces,
  Clock3,
  LayoutDashboard,
  Layers,
  MonitorSmartphone,
  Rocket,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { pricingTierOptions, type DemoSolution } from "@/content/demo-data";
import { SolutionPreviewDialog } from "@/components/demo/solution-preview-dialog";

type SolutionsPreviewGridProps = {
  solutions: DemoSolution[];
};

const iconMap = {
  "Static Website": MonitorSmartphone,
  CMS: Layers,
  Dashboard: LayoutDashboard,
  SaaS: Rocket,
  "Dynamic App": Workflow,
} as const;

export function SolutionsPreviewGrid({ solutions }: SolutionsPreviewGridProps) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState("all");

  const filteredSolutions = useMemo(() => {
    const loweredQuery = query.trim().toLowerCase();

    return solutions.filter((solution) => {
      const matchesTier = tier === "all" || solution.pricingTier === tier;
      const matchesQuery =
        loweredQuery.length === 0 ||
        solution.name.toLowerCase().includes(loweredQuery) ||
        solution.summary.toLowerCase().includes(loweredQuery) ||
        solution.category.toLowerCase().includes(loweredQuery);

      return matchesTier && matchesQuery;
    });
  }, [query, solutions, tier]);

  return (
    <section className="space-y-6">
      <Card className="panel-soft-strong">
        <CardContent className="grid gap-4 p-4 sm:grid-cols-[1fr_220px] sm:items-end">
          <div className="space-y-2">
            <label htmlFor="solution-search" className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">
              Search Solutions
            </label>
            <Input
              id="solution-search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search by name, category, or outcome"
              className="h-11"
            />
          </div>
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Pricing Tier</p>
            <Select value={tier} onValueChange={setTier}>
              <SelectTrigger className="h-11">
                <SelectValue placeholder="Filter by tier" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Tiers</SelectItem>
                {pricingTierOptions.map((option) => (
                  <SelectItem key={option} value={option}>
                    {option}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        {filteredSolutions.map((solution) => {
          const CategoryIcon = iconMap[solution.category] ?? Braces;

          return (
          <Card
            key={solution.id}
            className="group panel-soft-strong relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_55px_rgba(5,14,38,0.35)]"
          >
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/20 blur-2xl" />
                <div className="absolute -left-12 bottom-0 h-32 w-32 rounded-full bg-violet-400/20 blur-2xl" />
              </div>
              <CardHeader className="relative space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge className="chip-accent inline-flex items-center gap-1.5">
                    <CategoryIcon className="h-3.5 w-3.5" />
                    {solution.category}
                  </Badge>
                  <Badge className="chip-violet">{solution.pricingTier}</Badge>
                </div>
                <CardTitle className="text-xl">{solution.name}</CardTitle>
                <CardDescription>{solution.summary}</CardDescription>
              </CardHeader>
              <CardContent className="relative space-y-4">
                <ul className="space-y-2 text-sm text-muted">
                  {solution.features.slice(0, 3).map((feature) => (
                    <li key={feature} className="panel-soft rounded-lg px-3 py-2 text-primary">
                      {feature}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {solution.techStack.map((tech) => (
                    <Badge
                      key={tech}
                      variant="outline"
                      className="chip-tech"
                    >
                      {tech}
                    </Badge>
                  ))}
                </div>

                <div className="panel-soft flex flex-wrap items-center justify-between gap-3 rounded-xl px-3 py-3">
                  <p className="inline-flex items-center gap-1.5 text-sm text-muted">
                    <Clock3 className="h-4 w-4 accent-text" />
                    Delivery: {solution.timeline}
                  </p>
                  <p className="text-sm font-semibold text-primary">{solution.pricingLabel}</p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <SolutionPreviewDialog solution={solution} />
                  <Button asChild variant="outline" size="sm">
                    <Link href="/contact">Request Demo</Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {filteredSolutions.length === 0 && (
        <Card className="panel-soft border-dashed">
          <CardContent className="p-8 text-center">
            <p className="text-sm text-muted">No matching solutions for the selected filter.</p>
          </CardContent>
        </Card>
      )}
    </section>
  );
}
