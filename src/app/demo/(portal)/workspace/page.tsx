import { Building2, CreditCard, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { billingHistory, workspaceMembers } from "@/content/demo-data";

export default function DemoWorkspacePage() {
  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="section-kicker">SaaS Workspace Demo</p>
          <h1 className="page-heading text-3xl text-primary sm:text-4xl">Tenant and Billing Operations</h1>
          <p className="mt-2 max-w-2xl text-sm text-muted">
            Simulate subscription management, team operations, and billing visibility across multiple workspace environments.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge className="chip-accent">Workspace Preview Mode</Badge>
          <Dialog>
            <DialogTrigger asChild>
              <Button size="sm" variant="outline">
                Invite Member
              </Button>
            </DialogTrigger>
            <DialogContent className="panel-soft-strong max-w-lg">
              <DialogHeader>
                <DialogTitle>Invite Team Member</DialogTitle>
                <DialogDescription>Read-only invite flow preview for stakeholder validation.</DialogDescription>
              </DialogHeader>
              <div className="space-y-3">
                <Input readOnly defaultValue="member@company.com" />
                <Input readOnly defaultValue="Product Manager" />
                <Button className="w-full" disabled>
                  Send Invite (Locked)
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]" data-tour="workspace-plan">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2">
              <Building2 className="h-5 w-5 accent-text" />
              Workspace Switching
            </CardTitle>
            <CardDescription>Switch tenant context in preview mode.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs uppercase tracking-[0.2em] text-muted">Active Workspace</p>
              <Select defaultValue="pilot-main">
                <SelectTrigger className="h-11">
                  <SelectValue placeholder="Select workspace" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="pilot-main">Pilot Workspace</SelectItem>
                  <SelectItem value="agency-lab">Agency Lab</SelectItem>
                  <SelectItem value="enterprise-sandbox">Enterprise Sandbox</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-4">
              <p className="text-sm font-semibold text-primary">Subscription Plan</p>
              <p className="mt-1 text-2xl font-semibold text-primary">Growth Annual</p>
              <p className="text-sm text-muted">$1,490 / month billed annually</p>
              <div className="mt-3 grid gap-2 text-sm text-muted sm:grid-cols-2">
                <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Seats: 24 / 30</p>
                <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Storage: 420 GB / 1 TB</p>
                <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">API Runs: 1.2M / month</p>
                <p className="rounded-lg border border-white/10 bg-white/5 px-3 py-2">Support: Priority Email</p>
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Seat Usage</p>
                  <Progress value={80} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Storage Usage</p>
                  <Progress value={42} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">API Quota</p>
                  <Progress value={60} />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2">
              <CreditCard className="h-5 w-5 text-cyan-200" />
              Billing Preview
            </CardTitle>
            <CardDescription>Invoice history and payment state simulation.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invoice</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {billingHistory.map((invoice) => (
                  <TableRow key={invoice.invoice}>
                    <TableCell className="font-medium text-primary">{invoice.invoice}</TableCell>
                    <TableCell>{invoice.date}</TableCell>
                    <TableCell>{invoice.amount}</TableCell>
                    <TableCell>
                      <Badge className="chip-accent">{invoice.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle>Team Members</CardTitle>
          <CardDescription>Workspace seat assignments and role visibility.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Seat</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {workspaceMembers.map((member) => (
                <TableRow key={member.name}>
                  <TableCell className="font-medium text-primary">{member.name}</TableCell>
                  <TableCell>{member.role}</TableCell>
                  <TableCell>{member.seat}</TableCell>
                  <TableCell>
                    <Button size="sm" variant="outline" disabled>
                      Edit (Locked)
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card className="relative overflow-hidden panel-soft-strong">
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2">
            <Lock className="h-5 w-5 accent-text" />
            Enterprise Expansion Features
          </CardTitle>
          <CardDescription>Visible in preview, unlockable with enterprise upgrade.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative overflow-hidden rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="grid gap-2 blur-sm sm:grid-cols-2">
              <p className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-primary">Cross-region failover controls</p>
              <p className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-primary">Advanced billing contracts API</p>
              <p className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-primary">Dedicated audit export pipelines</p>
              <p className="rounded-lg border border-white/10 bg-white/10 px-3 py-2 text-sm text-primary">Real-time tenant health scoring</p>
            </div>
            <div className="absolute inset-0 flex items-center justify-center bg-slate-950/45 text-center">
              <div>
                <p className="text-sm font-semibold text-primary">Upgrade to Enterprise</p>
                <p className="text-xs text-muted">These controls activate after production agreement.</p>
              </div>
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-cyan-300/25 bg-cyan-500/10 p-4">
            <p className="text-sm font-semibold text-cyan-700 dark:text-cyan-100">Upgrade CTA Banner</p>
            <p className="text-sm text-cyan-800/90 dark:text-cyan-50/90">
              Scale to enterprise tenancy with dedicated deployment and governance support.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

