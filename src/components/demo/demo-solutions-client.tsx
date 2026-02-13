"use client";

import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { SolutionsPreviewGrid } from "@/components/demo/solutions-preview-grid";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  pricingMatrix,
  purchasedSolutions,
  solutionComparison,
  type DemoSolution,
} from "@/content/demo-data";

type SolutionsPayload = {
  purchasedSolutions: DemoSolution[];
  orders: { id: string; solution: string; tier: string; amount: number; state: string; createdAt: string }[];
};

export function DemoSolutionsClient() {
  const [isLoading, setIsLoading] = useState(true);
  const [payload, setPayload] = useState<SolutionsPayload | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchSolutions() {
      try {
        const response = await fetch("/api/demo/mock/solutions", { cache: "no-store" });
        const data = (await response.json()) as { payload?: SolutionsPayload };

        if (mounted && data.payload) {
          setPayload(data.payload);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    fetchSolutions();

    return () => {
      mounted = false;
    };
  }, []);

  const solutions = payload?.purchasedSolutions || purchasedSolutions;

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3" data-tour="solutions-header">
        <div>
          <p className="section-kicker">Solutions Preview</p>
          <h1 className="page-heading text-3xl text-primary sm:text-4xl">Purchased Solution Demos</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Explore approved solution packages with interactive previews, technical stack visibility, and delivery milestones.
          </p>
        </div>
        <Badge className="chip-accent">Read-only Demo Controls</Badge>
      </div>

      {isLoading ? (
        <div className="grid gap-4 lg:grid-cols-2" data-tour="solution-grid">
          {Array.from({ length: 4 }).map((_, index) => (
            <Card key={`solution-loading-${index}`} className="panel-soft-strong">
              <CardHeader>
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-7 w-2/3" />
                <Skeleton className="h-4 w-full" />
              </CardHeader>
              <CardContent className="space-y-3">
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
                <Skeleton className="h-10 w-full rounded-xl" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div data-tour="solution-grid">
          <SolutionsPreviewGrid solutions={solutions} />
        </div>
      )}

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle>Solution Comparison Table</CardTitle>
          <CardDescription>Quick comparison across timeline, support, and delivery tier.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Offer</TableHead>
                <TableHead>Best For</TableHead>
                <TableHead>Delivery</TableHead>
                <TableHead>Support Window</TableHead>
                <TableHead>Tier</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {solutionComparison.map((item) => (
                <TableRow key={item.offer}>
                  <TableCell className="font-medium text-primary">{item.offer}</TableCell>
                  <TableCell>{item.bestFor}</TableCell>
                  <TableCell>{item.delivery}</TableCell>
                  <TableCell>{item.support}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-white/20 bg-white/5 text-primary">
                      {item.tier}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-3">
        {pricingMatrix.map((tier) => (
          <Card key={tier.tier} className="panel-soft-strong">
            <CardHeader>
              <CardTitle className="text-2xl">{tier.tier}</CardTitle>
              <CardDescription>{tier.price}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {tier.includes.map((item) => (
                <p key={item} className="inline-flex w-full items-center gap-2 rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-muted">
                  <Check className="h-4 w-4 text-cyan-200" />
                  {item}
                </p>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
