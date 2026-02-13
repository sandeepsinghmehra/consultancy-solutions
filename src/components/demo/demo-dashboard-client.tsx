"use client";

import { useEffect, useState } from "react";
import { Info } from "lucide-react";
import { DemoUsageChart } from "@/components/demo/demo-usage-chart";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import {
  aiAutomationMetrics,
  analyticsCards,
  lockedFeatures,
  projectStatusWidgets,
  usageChartData,
} from "@/content/demo-data";

type DashboardPayload = {
  analytics: {
    overviewCards: { title: string; value: string; delta: string }[];
    usageSeries: { week: string; usage: number; automation: number }[];
    automationMetrics: { label: string; value: string }[];
  };
  projects: { id: string; name: string; status: string; progress: number; owner: string }[];
  notifications: { id: string; type: string; message: string; at: string }[];
};

function formatNotificationTime(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
  });
}

export function DemoDashboardClient() {
  const [isLoading, setIsLoading] = useState(true);
  const [payload, setPayload] = useState<DashboardPayload | null>(null);

  useEffect(() => {
    let mounted = true;

    async function fetchDashboardData() {
      try {
        const response = await fetch("/api/demo/mock/dashboard", { cache: "no-store" });
        const data = (await response.json()) as { payload?: DashboardPayload };

        if (mounted && data.payload) {
          setPayload(data.payload);
        }
      } finally {
        if (mounted) {
          setIsLoading(false);
        }
      }
    }

    fetchDashboardData();

    return () => {
      mounted = false;
    };
  }, []);

  const overviewCards = payload?.analytics.overviewCards || analyticsCards;
  const usageSeries = payload?.analytics.usageSeries || usageChartData;
  const automationMetrics = payload?.analytics.automationMetrics || aiAutomationMetrics;
  const projects =
    payload?.projects.map((project) => ({
      project: project.name,
      status: project.status,
      progress: project.progress,
    })) || projectStatusWidgets;
  const notifications = payload?.notifications || [];

  return (
    <TooltipProvider delayDuration={100}>
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-3" data-tour="kpis">
          <div>
            <p className="section-kicker">Demo Dashboard</p>
            <h1 className="page-heading text-3xl text-primary sm:text-4xl">Interactive Client Control Center</h1>
          </div>
          <Badge className="chip-violet">Simulated Data | Read-only Session</Badge>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {isLoading
            ? Array.from({ length: 4 }).map((_, index) => (
                <Card key={`loading-card-${index}`} className="panel-soft-strong">
                  <CardHeader className="space-y-2 pb-2">
                    <Skeleton className="h-4 w-28" />
                    <Skeleton className="h-8 w-20" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-4 w-24" />
                  </CardContent>
                </Card>
              ))
            : overviewCards.map((item) => (
                <Card
                  key={item.title}
                  className="panel-soft-strong shadow-[0_0_0_1px_rgba(129,140,248,0.16),0_18px_42px_rgba(6,15,40,0.5)]"
                >
                  <CardHeader className="space-y-1 pb-2">
                    <CardDescription className="flex items-center gap-2 text-muted">
                      {item.title}
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <button
                            type="button"
                            className="inline-flex h-4 w-4 items-center justify-center rounded-full text-muted hover:text-primary"
                            aria-label="Metric detail"
                          >
                            <Info className="h-3.5 w-3.5" />
                          </button>
                        </TooltipTrigger>
                        <TooltipContent>
                          <p>Preview metrics are sampled from anonymized reference data.</p>
                        </TooltipContent>
                      </Tooltip>
                    </CardDescription>
                    <CardTitle className="text-2xl">{item.value}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-cyan-700 dark:text-cyan-100">{item.delta} vs previous period</p>
                  </CardContent>
                </Card>
              ))}
        </div>

        <div className="grid gap-4 xl:grid-cols-[1.45fr_1fr]">
          <Card className="panel-soft-strong" data-tour="solutions">
            <CardHeader>
              <CardTitle>Usage & Automation Trends</CardTitle>
              <CardDescription>Interactive chart preview for stakeholder performance review.</CardDescription>
            </CardHeader>
            <CardContent>{isLoading ? <Skeleton className="h-[290px] w-full" /> : <DemoUsageChart data={[...usageSeries]} />}</CardContent>
          </Card>

          <Card className="panel-soft-strong">
            <CardHeader>
              <CardTitle>Client Project Status</CardTitle>
              <CardDescription>Current progress across signed solutions.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {isLoading
                ? Array.from({ length: 4 }).map((_, index) => (
                    <div key={`loading-project-${index}`} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
                      <Skeleton className="h-4 w-2/3" />
                      <Skeleton className="h-2 w-full" />
                      <Skeleton className="h-3 w-20" />
                    </div>
                  ))
                : projects.map((widget) => (
                    <div key={widget.project} className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-sm font-medium text-primary">{widget.project}</p>
                        <Badge variant="outline" className="border-white/20 bg-white/5 text-primary">
                          {widget.status}
                        </Badge>
                      </div>
                      <Progress value={widget.progress} />
                      <p className="text-xs text-muted">{widget.progress}% completed</p>
                    </div>
                  ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <Card className="panel-soft-strong" data-tour="operations">
            <CardHeader>
              <CardTitle>AI Automation Metrics</CardTitle>
              <CardDescription>Performance outcomes from current workflow orchestration.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-3 sm:grid-cols-2">
              {isLoading
                ? Array.from({ length: 4 }).map((_, index) => <Skeleton key={`loading-metric-${index}`} className="h-20 w-full rounded-xl" />)
                : automationMetrics.map((metric) => (
                    <div key={metric.label} className="rounded-xl border border-white/10 bg-white/5 p-3">
                      <p className="text-xs uppercase tracking-[0.18em] text-muted">{metric.label}</p>
                      <p className="mt-1 text-lg font-semibold text-primary">{metric.value}</p>
                    </div>
                  ))}
            </CardContent>
          </Card>

          <Card className="panel-soft-strong">
            <CardHeader>
              <CardTitle>Recent Activity Timeline</CardTitle>
              <CardDescription>System notifications and workflow events from simulated APIs.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {isLoading ? (
                Array.from({ length: 4 }).map((_, index) => <Skeleton key={`loading-notification-${index}`} className="h-16 w-full rounded-xl" />)
              ) : notifications.length > 0 ? (
                notifications.map((item) => (
                  <div key={item.id} className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-sm text-primary">{item.message}</p>
                    <p className="mt-1 text-xs text-muted">{formatNotificationTime(item.at)}</p>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted">No events available in this session.</p>
              )}
            </CardContent>
          </Card>
        </div>

        <Card className="relative overflow-hidden panel-soft-strong">
          <CardHeader>
            <CardTitle>Locked Enterprise Controls</CardTitle>
            <CardDescription>
              Advanced modules are intentionally blurred in preview mode. Upgrade unlocks production configuration.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="space-y-2 blur-sm">
                {lockedFeatures.map((feature) => (
                  <div key={feature} className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-primary">
                    {feature}
                  </div>
                ))}
              </div>
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/45 text-center">
                <p className="text-sm font-semibold text-primary">Available after production approval</p>
                <p className="text-xs text-muted">Upgrade package enables these controls.</p>
              </div>
            </div>

            <div className="mt-4 rounded-xl border border-cyan-300/25 bg-cyan-500/10 px-4 py-3">
              <p className="text-sm font-medium text-cyan-700 dark:text-cyan-100">Unlock Full System</p>
              <p className="text-sm text-cyan-800/90 dark:text-cyan-50/90">
                Move from pilot to production with secure API integrations and deployment controls.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>
    </TooltipProvider>
  );
}
