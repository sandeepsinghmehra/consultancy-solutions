"use client";

import Link from "next/link";
import {
  AppWindow,
  BarChart3,
  Clock3,
  Database,
  LayoutTemplate,
  Rocket,
} from "lucide-react";
import type { Solution } from "@/content/solutions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

type SolutionCardProps = {
  solution: Solution;
  onViewDetails: (solution: Solution) => void;
};

const iconByCategory = {
  "Static Websites": LayoutTemplate,
  "Dynamic Apps": AppWindow,
  "CMS Systems": Database,
  "SaaS Starter Kits": Rocket,
  Dashboards: BarChart3,
} as const;

const tierVariant = {
  Starter: "default",
  Growth: "secondary",
  Enterprise: "outline",
} as const;

export function SolutionCard({ solution, onViewDetails }: SolutionCardProps) {
  const Icon = iconByCategory[solution.category];

  return (
    <div className="rounded-2xl bg-gradient-to-br from-indigo-500/45 via-purple-500/25 to-cyan-500/35 p-[1px] transition-transform duration-300 hover:-translate-y-1">
      <Card className="panel-soft-strong h-full rounded-2xl backdrop-blur-xl">
        <CardHeader className="space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-300/25 bg-indigo-500/15">
              <Icon className="h-5 w-5 accent-text-strong" />
            </div>
            <Badge variant={tierVariant[solution.pricingTier]}>{solution.pricingTier}</Badge>
          </div>
          <div>
            <CardTitle className="text-primary">{solution.name}</CardTitle>
            <CardDescription className="mt-2 text-muted">
              {solution.description}
            </CardDescription>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          <div>
            <p className="accent-text text-xs uppercase tracking-[0.18em]">
              Key Features
            </p>
            <ul className="mt-2 space-y-2 text-sm text-primary">
              {solution.features.map((feature) => (
                <li key={feature} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[var(--accent-text)]" />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.18em] text-indigo-200/80">
              Tech Stack
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {solution.techStack.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 text-sm text-muted">
            <Clock3 className="h-4 w-4 accent-text" />
            <span>{solution.deliveryTimeline}</span>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-2 sm:flex-row">
          <Button onClick={() => onViewDetails(solution)} className="w-full">
            View Details
          </Button>
          <Button asChild variant="outline" className="w-full">
            <Link href="/contact">Request Demo</Link>
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
