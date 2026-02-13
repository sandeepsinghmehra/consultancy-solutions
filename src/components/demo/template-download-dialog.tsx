"use client";

import { Download, FileCode2, Layers, Rocket } from "lucide-react";
import { siteConfig, type TemplateProjectId } from "@/config/site";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

type TemplateDownloadDialogProps = {
  projectId?: TemplateProjectId;
  triggerLabel?: string;
  triggerVariant?: "default" | "outline" | "ghost";
  triggerSize?: "default" | "sm" | "lg";
};

const optionIconMap = {
  html: FileCode2,
  nextjs: Layers,
  react: Rocket,
} as const;

export function TemplateDownloadDialog({
  projectId = "static",
  triggerLabel = "Download ZIP",
  triggerVariant = "default",
  triggerSize = "default",
}: TemplateDownloadDialogProps) {
  const selectedProject = siteConfig.templateProjects[projectId] ?? siteConfig.templateProjects.static;

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant={triggerVariant} size={triggerSize}>
          <Download className="h-4 w-4" />
          {triggerLabel}
        </Button>
      </DialogTrigger>
      <DialogContent className="panel-soft-strong max-w-3xl">
        <DialogHeader>
          <DialogTitle>Choose Stack for {selectedProject.label}</DialogTitle>
          <DialogDescription>
            Select the package you want to download for this selected preview project.
          </DialogDescription>
        </DialogHeader>

        <div className="grid gap-3 md:grid-cols-3">
          {selectedProject.downloads.map((option) => {
            const OptionIcon = optionIconMap[option.id];

            return (
              <article key={option.id} className="panel-soft-strong space-y-3 rounded-xl p-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge className="chip-accent inline-flex items-center gap-1.5">
                    <OptionIcon className="h-3.5 w-3.5" />
                    {option.id.toUpperCase()}
                  </Badge>
                </div>

                <div className="space-y-2">
                  <p className="text-sm font-semibold text-primary">{option.label}</p>
                  <p className="text-sm text-muted">{option.description}</p>
                  <p className="text-xs text-muted">{option.quickStart}</p>
                </div>

                <Button asChild size="sm" className="w-full">
                  <a href={option.zipUrl} download>
                    Download ZIP
                  </a>
                </Button>
              </article>
            );
          })}
        </div>
      </DialogContent>
    </Dialog>
  );
}
