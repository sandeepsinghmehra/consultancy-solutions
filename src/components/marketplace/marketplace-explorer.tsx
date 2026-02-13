"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import type { PricingTier, Solution } from "@/content/solutions";
import { SolutionCard } from "@/components/marketplace/solution-card";
import { SolutionDetailDialog } from "@/components/marketplace/solution-detail-dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type TierFilter = "All" | PricingTier;

type MarketplaceExplorerProps = {
  solutions: Solution[];
};

const tierFilters: TierFilter[] = ["All", "Starter", "Growth", "Enterprise"];

export function MarketplaceExplorer({ solutions }: MarketplaceExplorerProps) {
  const [query, setQuery] = useState("");
  const [tier, setTier] = useState<TierFilter>("All");
  const [activeSolution, setActiveSolution] = useState<Solution | null>(null);

  const filteredSolutions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return solutions.filter((solution) => {
      const tierMatch = tier === "All" || solution.pricingTier === tier;
      const searchMatch =
        normalizedQuery.length === 0 ||
        solution.name.toLowerCase().includes(normalizedQuery) ||
        solution.description.toLowerCase().includes(normalizedQuery) ||
        solution.category.toLowerCase().includes(normalizedQuery) ||
        solution.techStack.some((stack) =>
          stack.toLowerCase().includes(normalizedQuery)
        );
      return tierMatch && searchMatch;
    });
  }, [query, tier, solutions]);

  return (
    <div className="space-y-8">
      <section className="panel-soft rounded-2xl p-5 backdrop-blur-sm">
        <div className="grid gap-4 md:grid-cols-[1fr_220px]">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-muted" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search solutions, categories, or stack..."
              className="pl-9"
            />
          </div>

          <Select
            value={tier}
            onValueChange={(value) => setTier(value as TierFilter)}
          >
            <SelectTrigger>
              <SelectValue placeholder="Filter by pricing tier" />
            </SelectTrigger>
            <SelectContent>
              {tierFilters.map((filter) => (
                <SelectItem key={filter} value={filter}>
                  {filter} Tier
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <p className="mt-3 text-sm text-muted">
          Showing {filteredSolutions.length} of {solutions.length} solutions
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {filteredSolutions.map((solution) => (
          <SolutionCard
            key={solution.id}
            solution={solution}
            onViewDetails={setActiveSolution}
          />
        ))}
      </section>

      <section className="panel-soft rounded-2xl p-6 backdrop-blur-sm">
        <p className="section-kicker">Comparison Table</p>
        <h2 className="mt-3 text-2xl font-semibold text-primary md:text-3xl">
          Solution Fit Comparison
        </h2>
        <p className="mt-2 text-sm text-muted">
          Compare delivery timeline, pricing tier, and category fit before you choose.
        </p>

        <div className="mt-5 overflow-hidden rounded-xl border border-[var(--surface-panel-border)]">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Solution</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Timeline</TableHead>
                <TableHead>Pricing</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {solutions.map((solution) => (
                <TableRow key={solution.id}>
                  <TableCell className="font-medium text-primary">
                    {solution.name}
                  </TableCell>
                  <TableCell className="text-muted">{solution.category}</TableCell>
                  <TableCell className="text-muted">{solution.deliveryTimeline}</TableCell>
                  <TableCell className="text-muted">{solution.pricingTier}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </section>

      <SolutionDetailDialog
        solution={activeSolution}
        open={Boolean(activeSolution)}
        onOpenChange={(open) => {
          if (!open) {
            setActiveSolution(null);
          }
        }}
      />
    </div>
  );
}
