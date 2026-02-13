"use client";

import type { Solution } from "@/content/solutions";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

type SolutionDetailDialogProps = {
  solution: Solution | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

export function SolutionDetailDialog({
  solution,
  open,
  onOpenChange,
}: SolutionDetailDialogProps) {
  if (!solution) {
    return null;
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{solution.name}</DialogTitle>
          <DialogDescription>{solution.description}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-2">
          <Badge>{solution.pricingTier}</Badge>
          <Badge variant="outline">{solution.deliveryTimeline}</Badge>
        </div>

        <Tabs defaultValue="features">
          <TabsList>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="stack">Stack</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
          </TabsList>

          <TabsContent value="features">
            <ul className="space-y-2 text-sm text-primary">
              {solution.features.map((feature) => (
                <li key={feature} className="panel-soft rounded-lg px-3 py-2">
                  {feature}
                </li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="stack">
            <div className="flex flex-wrap gap-2">
              {solution.techStack.map((tech) => (
                <Badge key={tech} variant="secondary">
                  {tech}
                </Badge>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="delivery">
            <div className="panel-soft space-y-3 rounded-lg p-4 text-sm">
              <p className="text-muted">Estimated timeline:</p>
              <p className="font-semibold text-primary">{solution.deliveryTimeline}</p>
              <p className="text-muted">
                Delivery includes onboarding, implementation, and launch-ready handoff.
              </p>
            </div>
          </TabsContent>
        </Tabs>

        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Close
          </Button>
          <Button>Request Demo</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
