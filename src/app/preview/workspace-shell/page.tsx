import type { Metadata } from "next";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export const metadata: Metadata = {
  title: "Workspace Preview Template",
  description: "Read-only SaaS workspace preview template for iframe mode.",
};

export default function WorkspaceShellPreviewPage() {
  return (
    <div className="space-y-4 p-4">
      <section className="section-card rounded-3xl px-6 py-8">
        <p className="section-kicker">SaaS Workspace Preview</p>
        <h1 className="page-heading mt-3 text-3xl font-semibold text-primary">Tenant Operations Interface</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          A productized workspace shell showing subscription, seat usage, and billing controls for enterprise pilots.
        </p>
      </section>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-lg">Plan Status</CardTitle>
            <CardDescription>Growth Annual</CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            <Badge className="chip-accent">Active</Badge>
            <p className="text-sm text-muted">$1,490 / month billed annually</p>
          </CardContent>
        </Card>
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-lg">Seat Usage</CardTitle>
            <CardDescription>24 / 30 seats</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={80} />
          </CardContent>
        </Card>
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="text-lg">API Quota</CardTitle>
            <CardDescription>1.2M / 2M monthly runs</CardDescription>
          </CardHeader>
          <CardContent>
            <Progress value={60} />
          </CardContent>
        </Card>
      </div>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle>Billing Timeline</CardTitle>
          <CardDescription>Read-only invoice visibility in demo mode.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {["INV-1402 | Paid | Feb 01, 2026", "INV-1369 | Paid | Jan 01, 2026", "INV-1331 | Paid | Dec 01, 2025"].map(
            (line) => (
              <p key={line} className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-sm text-primary">
                {line}
              </p>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
}
