"use client";

import type { ComponentType } from "react";
import { useEffect, useMemo, useRef, useState } from "react";
import { Expand, Laptop, MonitorSmartphone, Tablet } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import type { TemplateProjectId } from "@/config/site";
import { cn } from "@/lib/utils";

type PreviewTemplate = {
  id: string;
  projectId: TemplateProjectId;
  name: string;
  kind: "Static Template" | "CMS Preview" | "SaaS Workspace";
  url: string;
};

type IframePreviewEngineProps = {
  primaryUrl: string;
  onTemplateChange?: (template: PreviewTemplate) => void;
};

type DeviceMode = "desktop" | "tablet" | "mobile";

const deviceModes: { value: DeviceMode; label: string; icon: ComponentType<{ className?: string }> }[] = [
  { value: "desktop", label: "Desktop", icon: Laptop },
  { value: "tablet", label: "Tablet", icon: Tablet },
  { value: "mobile", label: "Mobile", icon: MonitorSmartphone },
];

const deviceClassMap: Record<DeviceMode, string> = {
  desktop: "w-full",
  tablet: "mx-auto w-[920px] max-w-full",
  mobile: "mx-auto w-[390px] max-w-full",
};

export function IframePreviewEngine({ primaryUrl, onTemplateChange }: IframePreviewEngineProps) {
  const [selectedDevice, setSelectedDevice] = useState<DeviceMode>("desktop");
  const [selectedTemplateId, setSelectedTemplateId] = useState("static-main");
  const [isFrameLoading, setIsFrameLoading] = useState(true);
  const [hasFrameError, setHasFrameError] = useState(false);
  const frameContainerRef = useRef<HTMLDivElement | null>(null);

  const templates = useMemo<PreviewTemplate[]>(
    () => [
      {
        id: "static-main",
        projectId: "static",
        name: "Static Website Kit",
        kind: "Static Template",
        url: primaryUrl,
      },
      {
        id: "cms-preview",
        projectId: "cms",
        name: "CMS Preview Page",
        kind: "CMS Preview",
        url: "/preview/cms-landing",
      },
      {
        id: "workspace-preview",
        projectId: "workspace",
        name: "SaaS Workspace Preview",
        kind: "SaaS Workspace",
        url: "/preview/workspace-shell",
      },
    ],
    [primaryUrl]
  );

  const selectedTemplate = templates.find((item) => item.id === selectedTemplateId) ?? templates[0];

  useEffect(() => {
    if (!selectedTemplate || !onTemplateChange) {
      return;
    }

    onTemplateChange(selectedTemplate);
  }, [onTemplateChange, selectedTemplate]);

  async function toggleFullscreen() {
    if (!frameContainerRef.current) {
      return;
    }

    if (document.fullscreenElement) {
      await document.exitFullscreen();
      return;
    }

    await frameContainerRef.current.requestFullscreen();
  }

  return (
    <div className="grid gap-3 lg:grid-cols-[220px_minmax(0,1fr)]">
      <aside className="space-y-2 rounded-xl border border-white/10 bg-white/5 p-3">
        <p className="text-xs uppercase tracking-[0.18em] text-muted">Template Switcher</p>
        {templates.map((template) => {
          const isSelected = selectedTemplate.id === template.id;

          return (
            <button
              type="button"
              key={template.id}
              onClick={() => {
                setSelectedTemplateId(template.id);
                setIsFrameLoading(true);
                setHasFrameError(false);
              }}
              className={cn(
                "w-full rounded-lg border px-3 py-2 text-left text-sm transition",
                isSelected
                  ? "border-[var(--accent-border)] bg-[var(--accent-bg)] text-primary"
                  : "border-white/10 bg-white/5 text-muted hover:border-[var(--surface-panel-border)] hover:text-primary"
              )}
            >
              <p className="font-medium">{template.name}</p>
              <p className="mt-1 text-xs opacity-80">{template.kind}</p>
            </button>
          );
        })}
      </aside>

      <div className="space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            {deviceModes.map((mode) => {
              const ModeIcon = mode.icon;

              return (
                <Button
                  key={mode.value}
                  type="button"
                  size="sm"
                  variant={selectedDevice === mode.value ? "default" : "outline"}
                  onClick={() => setSelectedDevice(mode.value)}
                >
                  <ModeIcon className="h-4 w-4" />
                  {mode.label}
                </Button>
              );
            })}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-white/20 bg-white/5 text-primary">
              {selectedTemplate.kind}
            </Badge>
            <Button type="button" size="sm" variant="outline" onClick={toggleFullscreen}>
              <Expand className="h-4 w-4" />
              Fullscreen
            </Button>
          </div>
        </div>

        <div ref={frameContainerRef} className="rounded-xl border border-[var(--surface-panel-border)] bg-[var(--surface)] p-2">
          <div className={cn("transition-all duration-300", deviceClassMap[selectedDevice])}>
            <div className="relative h-[66vh] w-full">
              {isFrameLoading ? (
                <div className="pointer-events-none absolute inset-0 z-10">
                  <Skeleton className="h-full w-full rounded-xl" />
                </div>
              ) : null}

              <iframe
                key={selectedTemplate.id}
                title={`${selectedTemplate.name} preview`}
                src={selectedTemplate.url}
                className={cn(
                  "h-full w-full rounded-xl border border-[var(--surface-panel-border)] bg-[var(--surface)] transition-opacity duration-200",
                  isFrameLoading ? "opacity-0" : "opacity-100"
                )}
                loading="eager"
                referrerPolicy="same-origin"
                onLoad={() => {
                  setHasFrameError(false);
                  setIsFrameLoading(false);
                }}
                onError={() => {
                  setHasFrameError(true);
                  setIsFrameLoading(false);
                }}
              />

              {hasFrameError ? (
                <div className="absolute inset-0 z-20 flex items-center justify-center rounded-xl border border-rose-300/30 bg-slate-950/70 p-4 text-center">
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-rose-200">Preview failed to load</p>
                    <p className="text-xs text-rose-100/80">
                      Open the template directly in a new tab.
                    </p>
                    <Button asChild size="sm" variant="outline">
                      <a href={selectedTemplate.url} target="_blank" rel="noreferrer">
                        Open Preview
                      </a>
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
