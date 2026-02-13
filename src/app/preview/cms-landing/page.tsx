import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export const metadata: Metadata = {
  title: "CMS Preview Template",
  description: "Read-only CMS preview template for demo iframe mode.",
};

export default function CmsLandingPreviewPage() {
  return (
    <div className="space-y-4 p-4">
      <section className="section-card soft-grid rounded-3xl px-6 py-8">
        <p className="section-kicker">CMS Preview</p>
        <h1 className="page-heading mt-3 text-3xl font-semibold text-primary">Block-Based Editorial Demo</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          This iframe preview simulates a dynamic CMS content page with reusable components and workflow-ready structure.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="chip-accent">Live Preview</Badge>
          <Badge className="chip-violet">Read-only</Badge>
        </div>
      </section>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle>Hero Content Block</CardTitle>
            <CardDescription>Editable title and summary slots.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Input readOnly defaultValue="AI Workflow Automation for Enterprise Teams" />
            <Textarea
              readOnly
              defaultValue="Build scalable automation systems, approval flows, and observability-first release models."
              className="min-h-24"
            />
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle>Feature Stack Block</CardTitle>
            <CardDescription>Reusable feature cards and trust modules.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-2 sm:grid-cols-2">
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">Role-based publishing</p>
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">Media governance</p>
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">SEO metadata automation</p>
            <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">Revision history</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
