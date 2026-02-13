import { ArrowRight, Bold, FileStack, Italic, List, UploadCloud } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Textarea } from "@/components/ui/textarea";
import { cmsBlocks, mediaLibrary, publishWorkflow } from "@/content/demo-data";

export default function DemoCmsPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="section-kicker">CMS Demo</p>
        <h1 className="page-heading text-3xl text-primary sm:text-4xl">Block-Based Editorial Workspace</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Preview content operations with a composable page builder, media governance, and approval workflow simulation.
        </p>
      </div>

      <div className="grid gap-4 xl:grid-cols-[240px_1fr_280px]" data-tour="cms-canvas">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-base">Block Library</CardTitle>
            <CardDescription>Drag blocks into layout canvas.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {cmsBlocks.map((block) => (
              <button
                type="button"
                key={block}
                className="w-full rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-primary transition hover:border-indigo-300/30 hover:bg-white/10"
              >
                {block}
              </button>
            ))}
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-base">Page Canvas Preview</CardTitle>
            <CardDescription>Editable sections with contextual controls.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex flex-wrap gap-2 rounded-xl border border-white/10 bg-white/5 p-2">
              {[
                { label: "Bold", icon: Bold },
                { label: "Italic", icon: Italic },
                { label: "List", icon: List },
              ].map((tool) => {
                const ToolIcon = tool.icon;

                return (
                  <Button key={tool.label} size="sm" variant="outline" disabled>
                    <ToolIcon className="h-4 w-4" />
                    {tool.label}
                  </Button>
                );
              })}
              <Badge variant="outline" className="border-white/20 bg-white/5 text-primary">
                Editor Toolbar (Read-only)
              </Badge>
            </div>
            <div className="rounded-xl border border-indigo-300/20 bg-indigo-500/10 p-4">
              <p className="accent-text text-xs uppercase tracking-[0.2em]">Hero Block</p>
              <Input defaultValue="AI-Driven Consultancy for Scalable Teams" readOnly className="mt-2" />
              <Textarea
                defaultValue="Launch conversion-ready experiences with enterprise-grade automation and modern systems architecture."
                readOnly
                className="mt-2 min-h-24"
              />
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Feature Grid Block</p>
              <div className="mt-2 grid gap-2 sm:grid-cols-2">
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-muted">AI workflow automations</div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-muted">Launch-ready CMS modules</div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-muted">LLM orchestration integrations</div>
                <div className="rounded-lg border border-white/10 bg-white/5 p-2 text-sm text-muted">Security-first deployment</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-base">Inspector Panel</CardTitle>
            <CardDescription>Read-only configuration controls.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Slug</p>
              <Input defaultValue="ai-consultancy-launch" readOnly className="mt-2" />
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">SEO Description</p>
              <Textarea defaultValue="Premium AI consultancy solutions for startups and enterprises." readOnly className="mt-2 min-h-20" />
            </div>
            <Button type="button" className="w-full" disabled>
              Publish to Production (Locked)
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-base">Media Library Mock</CardTitle>
            <CardDescription>Asset management preview with upload controls disabled.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button type="button" variant="outline" disabled>
              <UploadCloud className="h-4 w-4" />
              Upload Asset (Disabled)
            </Button>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Size</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mediaLibrary.map((asset) => (
                  <TableRow key={asset.name}>
                    <TableCell className="font-medium text-primary">{asset.name}</TableCell>
                    <TableCell>{asset.type}</TableCell>
                    <TableCell>{asset.size}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-base">Publish Workflow Timeline</CardTitle>
            <CardDescription>Approval path for content release.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {publishWorkflow.map((step, index) => (
              <div key={step.step} className="flex gap-3">
                <div className="flex w-6 flex-col items-center">
                  <span className="mt-1 h-2.5 w-2.5 rounded-full bg-indigo-300" />
                  {index !== publishWorkflow.length - 1 ? <span className="mt-1 h-full w-px bg-white/20" /> : null}
                </div>
                <div className="flex-1 rounded-lg border border-white/10 bg-white/5 px-3 py-2">
                  <p className="text-sm font-medium text-primary">{step.step}</p>
                  <p className="text-xs text-muted">Owner: {step.owner}</p>
                  <Badge variant="outline" className="mt-2 border-white/20 bg-white/5 text-primary">
                    {step.status}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2 text-base">
            <FileStack className="h-4 w-4 accent-text" />
            CMS Schema Code Preview
          </CardTitle>
          <CardDescription>Read-only export preview for technical review.</CardDescription>
        </CardHeader>
        <CardContent>
          <pre className="code-preview">{`{
  "contentType": "landing_page",
  "fields": ["title", "subtitle", "blocks", "seo", "cta"],
  "workflow": {
    "draft": true,
    "review": true,
    "approval": "operations",
    "publish": "automation-bot"
  }
}`}</pre>
        </CardContent>
      </Card>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle className="text-base">Revision History</CardTitle>
          <CardDescription>Version snapshots for editorial audits.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {[
            "v12 | Hero copy updated | by Content Strategist",
            "v11 | Added feature grid block | by Marketing Lead",
            "v10 | SEO metadata update | by Automation Bot",
          ].map((entry) => (
            <p key={entry} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">
              {entry}
            </p>
          ))}
        </CardContent>
      </Card>

      <Card className="border-cyan-300/25 bg-cyan-500/10">
        <CardContent className="flex flex-wrap items-center justify-between gap-3 p-4">
          <div>
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-100">Upgrade CTA Banner</p>
            <p className="text-sm text-cyan-800/90 dark:text-cyan-50/90">
              Unlock live publishing and multi-locale distribution after contract expansion.
            </p>
          </div>
          <Button type="button" variant="outline" disabled>
            Request Upgrade
            <ArrowRight className="h-4 w-4" />
          </Button>
        </CardContent>
      </Card>
    </section>
  );
}

