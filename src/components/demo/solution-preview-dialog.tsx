"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Braces,
  LayoutDashboard,
  Layers,
  MonitorSmartphone,
  Rocket,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { DemoSolution } from "@/content/demo-data";
import { IframePreviewEngine } from "@/components/demo/iframe-preview-engine";
import { TemplateDownloadDialog } from "@/components/demo/template-download-dialog";
import type { TemplateProjectId } from "@/config/site";
import { cn } from "@/lib/utils";

type SolutionPreviewDialogProps = {
  solution: DemoSolution;
};

const iconMap = {
  "Static Website": MonitorSmartphone,
  CMS: Layers,
  Dashboard: LayoutDashboard,
  SaaS: Rocket,
  "Dynamic App": Workflow,
} as const;

function renderPreview(
  solution: DemoSolution,
  onTemplateChange: (projectId: TemplateProjectId, previewUrl: string) => void
) {
  if (solution.previewType === "iframe") {
    const previewUrl = solution.previewUrl || "/preview/static-website";

    return (
      <div className="space-y-2">
        <IframePreviewEngine
          primaryUrl={previewUrl}
          onTemplateChange={(template) => onTemplateChange(template.projectId, template.url)}
        />
      </div>
    );
  }

  const codePreview = {
    cms: `{
  "editor": "block-builder",
  "publish": "approval-workflow",
  "localization": true
}`,
    admin: `{
  "module": "governance-dashboard",
  "rbac": ["Admin", "Editor", "Analyst", "Viewer"],
  "auditLog": true
}`,
    workspace: `{
  "workspace": "multi-tenant",
  "billing": "preview-enabled",
  "memberRoles": ["Owner", "Operator", "Finance"]
}`,
  } as const;

  return (
    <div className="space-y-3 rounded-xl border border-white/15 bg-white/5 p-4">
      <p className="text-sm text-primary">Interactive preview module is enabled in this environment.</p>
      <pre className="code-preview">{codePreview[solution.previewType]}</pre>
    </div>
  );
}

export function SolutionPreviewDialog({ solution }: SolutionPreviewDialogProps) {
  const CategoryIcon = iconMap[solution.category] ?? Braces;
  const defaultPreviewUrl = solution.previewUrl || "/preview/static-website";
  const [selectedProjectId, setSelectedProjectId] = useState<TemplateProjectId>("static");
  const [selectedPreviewUrl, setSelectedPreviewUrl] = useState(defaultPreviewUrl);

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button type="button" size="sm">
          <CategoryIcon className="h-4 w-4" />
          View Details
        </Button>
      </DialogTrigger>
      <DialogContent
        className={cn(
          solution.previewType === "iframe" ? "max-w-6xl" : "max-w-3xl",
          "panel-soft-strong"
        )}
      >
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-2xl">
            <CategoryIcon className="h-5 w-5 accent-text" />
            {solution.name}
          </DialogTitle>
          <DialogDescription>{solution.summary}</DialogDescription>
        </DialogHeader>

        <div className="flex flex-wrap items-center gap-2">
          <Badge className="chip-accent">{solution.category}</Badge>
          <Badge className="chip-violet">{solution.pricingTier}</Badge>
          <Badge variant="outline" className="text-primary">
            Delivery {solution.timeline}
          </Badge>
        </div>

        {renderPreview(solution, (projectId, previewUrl) => {
          setSelectedProjectId(projectId);
          setSelectedPreviewUrl(previewUrl);
        })}

        {solution.previewType === "iframe" ? (
          <div className="flex flex-wrap justify-end gap-2">
            <TemplateDownloadDialog
              projectId={selectedProjectId}
              triggerLabel="Download ZIP"
              triggerVariant="outline"
              triggerSize="sm"
            />
            <Button asChild size="sm" variant="outline">
              <Link href={selectedPreviewUrl} target="_blank" rel="noreferrer">
                Open Full Preview
              </Link>
            </Button>
          </div>
        ) : null}

        <Tabs defaultValue="features">
          <TabsList>
            <TabsTrigger value="features">Features</TabsTrigger>
            <TabsTrigger value="stack">Stack</TabsTrigger>
            <TabsTrigger value="delivery">Delivery</TabsTrigger>
          </TabsList>
          <TabsContent value="features">
            <ul className="grid gap-2 text-sm text-muted sm:grid-cols-2">
              {solution.features.map((feature) => (
                <li key={feature} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {feature}
                </li>
              ))}
            </ul>
          </TabsContent>
          <TabsContent value="stack">
            <div className="flex flex-wrap gap-2">
              {solution.techStack.map((tech) => (
                <Badge key={tech} variant="outline" className="border-cyan-300/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-100">
                  {tech}
                </Badge>
              ))}
            </div>
          </TabsContent>
          <TabsContent value="delivery">
            <ol className="grid gap-2 text-sm text-muted">
              {solution.deliveryMilestones.map((milestone) => (
                <li key={milestone} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  {milestone}
                </li>
              ))}
            </ol>
          </TabsContent>
        </Tabs>

        <DialogFooter className="gap-2 sm:gap-2">
          {solution.previewType === "iframe" ? (
            <TemplateDownloadDialog
              projectId={selectedProjectId}
              triggerLabel="Download ZIP"
              triggerVariant="outline"
            />
          ) : null}
          <Button asChild variant="outline">
            <Link href="/contact">Request Demo</Link>
          </Button>
          <Button type="button">Approve for Delivery</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
