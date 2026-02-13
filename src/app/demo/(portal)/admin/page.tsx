import { AlertTriangle, FileClock, ShieldAlert, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { activityLogs, adminUsers, rolePermissions } from "@/content/demo-data";

const systemLogRows = [
  {
    event: "Admin role update blocked in demo mode",
    source: "RBAC Engine",
    severity: "Medium",
    at: "10:12 AM",
  },
  {
    event: "Security policy snapshot exported",
    source: "Compliance Service",
    severity: "Low",
    at: "09:46 AM",
  },
  {
    event: "Failed sign-in challenge auto-mitigated",
    source: "Auth Gateway",
    severity: "High",
    at: "08:31 AM",
  },
  {
    event: "New workspace member invite attempted",
    source: "Workspace Service",
    severity: "Low",
    at: "Yesterday",
  },
] as const;

const securityControls = [
  {
    label: "MFA Enforcement",
    detail: "Required for all admin and operator roles.",
    enabled: true,
  },
  {
    label: "Privileged Action Approval",
    detail: "Critical account actions require two-step approval.",
    enabled: true,
  },
  {
    label: "Anomaly Detection Guard",
    detail: "Suspicious access spikes are auto-throttled.",
    enabled: true,
  },
  {
    label: "External API Write Access",
    detail: "Blocked in read-only demo mode.",
    enabled: false,
  },
] as const;

const complianceBars = [
  { label: "SOC2 Control Coverage", value: 92 },
  { label: "Audit Log Retention", value: 88 },
  { label: "Encryption Posture", value: 96 },
] as const;

export default function DemoAdminPage() {
  return (
    <section className="space-y-6">
      <div>
        <p className="section-kicker">Admin Panel Demo</p>
        <h1 className="page-heading text-3xl text-primary sm:text-4xl">Governance and Access Controls</h1>
        <p className="mt-2 max-w-2xl text-sm text-muted">
          Preview user administration, role permissions, activity history, and system-level settings in a safe read-only sandbox.
        </p>
      </div>

      <Card className="panel-soft-strong" data-tour="admin-table">
        <CardHeader>
          <CardTitle>User Management</CardTitle>
          <CardDescription>Invites, status, and role assignments are non-editable in this demo.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {adminUsers.map((user) => (
                <TableRow key={user.email}>
                  <TableCell className="font-medium text-primary">{user.name}</TableCell>
                  <TableCell>{user.email}</TableCell>
                  <TableCell>
                    <Badge variant="outline" className="border-white/20 bg-white/5 text-primary">
                      {user.role}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge className={user.status === "Active" ? "chip-accent" : "chip-violet"}>{user.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1.05fr_0.95fr]">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle>Role Permissions</CardTitle>
            <CardDescription>Permission matrix with locked toggles.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {rolePermissions.map((permission) => (
              <div key={permission.role} className="rounded-xl border border-white/10 bg-white/5 p-3">
                <p className="text-sm font-semibold text-primary">{permission.role}</p>
                <div className="mt-2 grid gap-2 sm:grid-cols-3">
                  <p className="text-xs text-muted">
                    Manage Users: <span className="text-primary">{permission.manageUsers ? "Yes" : "No"}</span>
                  </p>
                  <p className="text-xs text-muted">
                    Publish: <span className="text-primary">{permission.publish ? "Yes" : "No"}</span>
                  </p>
                  <p className="text-xs text-muted">
                    Settings: <span className="text-primary">{permission.settings ? "Yes" : "No"}</span>
                  </p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2">
              <FileClock className="h-5 w-5 accent-text" />
              System Logs Viewer
            </CardTitle>
            <CardDescription>Operational events and security telemetry in read-only mode.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-2 sm:grid-cols-[1fr_170px]">
              <Input readOnly value="Search logs (read-only preview)" aria-label="Search logs" />
              <Select defaultValue="all">
                <SelectTrigger aria-label="Severity filter">
                  <SelectValue placeholder="Filter severity" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All severity</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Source</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Time</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {systemLogRows.map((log) => (
                  <TableRow key={`${log.event}-${log.at}`}>
                    <TableCell className="font-medium text-primary">{log.event}</TableCell>
                    <TableCell>{log.source}</TableCell>
                    <TableCell>
                      <Badge
                        className={
                          log.severity === "High"
                            ? "border-rose-300/30 bg-rose-500/10 text-rose-700 dark:text-rose-100"
                            : log.severity === "Medium"
                              ? "chip-violet"
                              : "chip-accent"
                        }
                      >
                        {log.severity}
                      </Badge>
                    </TableCell>
                    <TableCell>{log.at}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle className="inline-flex items-center gap-2">
            <ShieldCheck className="h-5 w-5 accent-text" />
            System Settings Panels
          </CardTitle>
          <CardDescription>All switches are preview-only and cannot be changed.</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-3 md:grid-cols-2">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-sm text-primary">Single Sign-On Enforcement</p>
            <Switch checked disabled />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-sm text-primary">Advanced IP Restrictions</p>
            <Switch checked disabled />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-sm text-primary">Custom Password Policy</p>
            <Switch checked disabled />
          </div>
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
            <p className="text-sm text-primary">Webhook Debug Mode</p>
            <Switch disabled />
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-[1fr_1fr]">
        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle>Billing Overview (Admin)</CardTitle>
            <CardDescription>Read-only financial summary for operations leadership.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">MRR</p>
              <p className="mt-1 text-xl font-semibold text-primary">$42,900</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Renewal Rate</p>
              <p className="mt-1 text-xl font-semibold text-primary">96.4%</p>
            </div>
            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">At-risk Accounts</p>
              <p className="mt-1 text-xl font-semibold text-primary">2</p>
            </div>
          </CardContent>
        </Card>

        <Card className="panel-soft-strong">
          <CardHeader>
            <CardTitle className="inline-flex items-center gap-2">
              <ShieldAlert className="h-5 w-5 accent-text" />
              Security Controls Mock
            </CardTitle>
            <CardDescription>Enterprise security layer preview for audit and governance checks.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              {securityControls.map((control) => (
                <div key={control.label} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 px-3 py-2">
                  <div>
                    <p className="text-sm font-medium text-primary">{control.label}</p>
                    <p className="text-xs text-muted">{control.detail}</p>
                  </div>
                  <Switch checked={control.enabled} disabled />
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-xs uppercase tracking-[0.16em] text-muted">Security Compliance Snapshot</p>
              <div className="mt-3 space-y-3">
                {complianceBars.map((item) => (
                  <div key={item.label} className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted">{item.label}</span>
                      <span className="text-primary">{item.value}%</span>
                    </div>
                    <Progress value={item.value} />
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="panel-soft-strong">
        <CardHeader>
          <CardTitle>Recent Governance Activity</CardTitle>
          <CardDescription>Immutable audit trail cards for quick stakeholder review.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {activityLogs.map((log) => (
            <div key={`${log.action}-${log.at}`} className="rounded-xl border border-white/10 bg-white/5 p-3">
              <p className="text-sm font-medium text-primary">{log.action}</p>
              <p className="mt-1 text-xs text-muted">
                {log.actor} | {log.at}
              </p>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card className="border-rose-300/25 bg-rose-500/10">
        <CardContent className="flex items-start gap-3 p-4">
          <AlertTriangle className="mt-0.5 h-5 w-5 text-rose-700 dark:text-rose-200" />
          <div>
            <p className="text-sm font-semibold text-rose-800 dark:text-rose-100">Destructive actions are blocked</p>
            <p className="text-sm text-rose-700/90 dark:text-rose-50/90">
              Delete user, reset credentials, and permission override actions remain disabled in contract demo mode.
            </p>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}

