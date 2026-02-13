"use client";

import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

type TourStep = {
  id: string;
  title: string;
  detail: string;
  selector: string;
};

const routeTourMap: Record<string, TourStep[]> = {
  "/demo": [
    {
      id: "kpis",
      title: "Start with KPI context",
      detail: "Review high-level analytics cards before diving into module details.",
      selector: '[data-tour="kpis"]',
    },
    {
      id: "solutions",
      title: "Inspect usage trends",
      detail: "Charts and project widgets reveal delivery momentum and automation load.",
      selector: '[data-tour="solutions"]',
    },
    {
      id: "operations",
      title: "Validate operations status",
      detail: "Track AI metrics and notification timeline before production signoff.",
      selector: '[data-tour="operations"]',
    },
  ],
  "/demo/solutions": [
    {
      id: "solutions-header",
      title: "Review purchased packages",
      detail: "This section maps approved offers to available interactive previews.",
      selector: '[data-tour="solutions-header"]',
    },
    {
      id: "solution-grid",
      title: "Open interactive previews",
      detail: "Each card supports modal preview with features, stack, and delivery tabs.",
      selector: '[data-tour="solution-grid"]',
    },
  ],
  "/demo/cms": [
    {
      id: "cms-canvas",
      title: "Test CMS canvas flow",
      detail: "Preview block-based editing and publishing workflow in read-only mode.",
      selector: '[data-tour="cms-canvas"]',
    },
  ],
  "/demo/admin": [
    {
      id: "admin-table",
      title: "Audit governance controls",
      detail: "Verify role matrix and activity logs before implementation approval.",
      selector: '[data-tour="admin-table"]',
    },
  ],
  "/demo/workspace": [
    {
      id: "workspace-plan",
      title: "Validate workspace billing",
      detail: "Check subscription, seat usage, and invoice timeline for deployment readiness.",
      selector: '[data-tour="workspace-plan"]',
    },
  ],
};

function getRouteSteps(pathname: string): TourStep[] {
  const directMatch = routeTourMap[pathname];
  if (directMatch) {
    return directMatch;
  }

  return [];
}

export function DemoGuidedTour() {
  const pathname = usePathname();
  const [stepIndex, setStepIndex] = useState(0);
  const [dismissed, setDismissed] = useState(false);

  const steps = useMemo(() => getRouteSteps(pathname), [pathname]);
  const currentStep = steps[stepIndex];
  const progressValue = steps.length > 0 ? ((stepIndex + 1) / steps.length) * 100 : 0;

  useEffect(() => {
    if (!currentStep || dismissed) {
      return;
    }

    const target = document.querySelector(currentStep.selector);
    if (!(target instanceof HTMLElement)) {
      return;
    }

    target.classList.add("tour-highlight");
    target.scrollIntoView({ behavior: "smooth", block: "center" });

    return () => {
      target.classList.remove("tour-highlight");
    };
  }, [currentStep, dismissed]);

  if (steps.length === 0) {
    return null;
  }

  const isLastStep = stepIndex === steps.length - 1;

  return (
    <>
      <AnimatePresence>
        {!dismissed && currentStep ? (
          <motion.aside
            key={`${pathname}-${currentStep.id}`}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="pointer-events-auto fixed bottom-5 right-5 z-40 w-[min(95vw,360px)] rounded-2xl border border-indigo-300/25 bg-[color:var(--surface-strong)] p-4 shadow-[0_24px_72px_rgba(4,13,38,0.52)] backdrop-blur-xl"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-start gap-2">
                <span className="panel-accent mt-0.5 inline-flex h-8 w-8 items-center justify-center rounded-lg accent-text-strong">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <p className="accent-text text-[0.65rem] uppercase tracking-[0.2em]">Guided Tour</p>
                  <p className="text-sm font-semibold text-primary">{currentStep.title}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setDismissed(true)}
                className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-white/10 bg-white/5 text-muted hover:text-primary"
                aria-label="Close guided tour"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-sm text-muted">{currentStep.detail}</p>

            <div className="mt-3 space-y-2">
              <Progress value={progressValue} />
              <p className="text-xs uppercase tracking-[0.16em] text-muted">
                Step {stepIndex + 1} of {steps.length}
              </p>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setStepIndex((prev) => Math.max(prev - 1, 0))}
                  disabled={stepIndex === 0}
                >
                  <ArrowLeft className="h-4 w-4" />
                  Back
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={() => setStepIndex((prev) => (isLastStep ? 0 : prev + 1))}
                >
                  {isLastStep ? "Restart" : "Next"}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
              <Button type="button" size="sm" variant="ghost" onClick={() => setDismissed(true)}>
                Skip Tour
              </Button>
            </div>
          </motion.aside>
        ) : null}
      </AnimatePresence>

      {dismissed ? (
        <Button
          type="button"
          size="sm"
          onClick={() => {
            setStepIndex(0);
            setDismissed(false);
          }}
          className="fixed bottom-5 right-5 z-40"
        >
          <Sparkles className="h-4 w-4" />
          Replay Tour
        </Button>
      ) : null}
    </>
  );
}
