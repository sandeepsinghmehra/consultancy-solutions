import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";

const componentItems = [
  { slug: "buttons", label: "Buttons", detail: "Action hierarchy with default, outline, and ghost styles." },
  { slug: "input", label: "Input", detail: "Single-line text field with consistent theme borders and focus states." },
  { slug: "select", label: "Select", detail: "Dropdown select styled for dark and light surface consistency." },
  { slug: "textarea", label: "Textarea", detail: "Multi-line text component for briefs, notes, and requirements." },
  { slug: "switch", label: "Switch", detail: "Toggle component for feature flags and settings panels." },
  { slug: "avatar", label: "Avatar", detail: "User identity and fallback initials for nav and dashboard use." },
  { slug: "table", label: "Table", detail: "Data table primitives for pricing, reports, and admin views." },
  { slug: "tabs", label: "Tabs", detail: "Segmented content navigation with themed active state styling." },
] as const;

type ComponentSlug = (typeof componentItems)[number]["slug"];

type ComponentPageProps = {
  params: Promise<{
    component: string;
  }>;
};

function isComponentSlug(value: string): value is ComponentSlug {
  return componentItems.some((item) => item.slug === value);
}

function renderComponentDemo(component: ComponentSlug) {
  switch (component) {
    case "buttons":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Button Variants</CardTitle>
            <CardDescription>Primary actions and secondary options with clear visual hierarchy.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            <Button>Primary Action</Button>
            <Button variant="outline">Secondary Action</Button>
            <Button variant="ghost">Ghost Action</Button>
          </CardContent>
        </Card>
      );

    case "input":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Input Examples</CardTitle>
            <CardDescription>Ideal for forms, filters, and search fields.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Input defaultValue="Project name" aria-label="Project name field" />
            <Input defaultValue="client@example.com" aria-label="Email field" />
          </CardContent>
        </Card>
      );

    case "select":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Select Examples</CardTitle>
            <CardDescription>Use for plan, tier, and category selection.</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 md:grid-cols-2">
            <Select defaultValue="growth">
              <SelectTrigger aria-label="Plan select">
                <SelectValue placeholder="Select plan" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="starter">Starter</SelectItem>
                <SelectItem value="growth">Growth</SelectItem>
                <SelectItem value="enterprise">Enterprise</SelectItem>
              </SelectContent>
            </Select>

            <Select defaultValue="weekly">
              <SelectTrigger aria-label="Schedule select">
                <SelectValue placeholder="Select cadence" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="daily">Daily</SelectItem>
                <SelectItem value="weekly">Weekly</SelectItem>
                <SelectItem value="monthly">Monthly</SelectItem>
              </SelectContent>
            </Select>
          </CardContent>
        </Card>
      );

    case "textarea":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Textarea Examples</CardTitle>
            <CardDescription>Best for requirements, notes, and long-form content input.</CardDescription>
          </CardHeader>
          <CardContent>
            <Textarea
              defaultValue="Need multi-page static template with reusable sections and clear conversion paths."
              aria-label="Requirement field"
            />
          </CardContent>
        </Card>
      );

    case "switch":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Switch Examples</CardTitle>
            <CardDescription>Toggle control for optional features and system settings.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="panel-soft flex items-center justify-between rounded-lg px-3 py-2">
              <p className="text-sm text-primary">Enable lead capture</p>
              <Switch checked />
            </div>
            <div className="panel-soft flex items-center justify-between rounded-lg px-3 py-2">
              <p className="text-sm text-primary">Enable newsletter automation</p>
              <Switch />
            </div>
          </CardContent>
        </Card>
      );

    case "avatar":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Avatar Examples</CardTitle>
            <CardDescription>Profile and team identity visuals for dashboard and nav contexts.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback>NF</AvatarFallback>
              </Avatar>
              <p className="text-sm text-primary">NovaFrame</p>
            </div>
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarFallback>AI</AvatarFallback>
              </Avatar>
              <p className="text-sm text-primary">AI Ops</p>
            </div>
          </CardContent>
        </Card>
      );

    case "table":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Table Examples</CardTitle>
            <CardDescription>Structured data presentation for plans, metrics, and users.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Tier</TableHead>
                  <TableHead>Timeline</TableHead>
                  <TableHead>Price</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Starter</TableCell>
                  <TableCell>7 days</TableCell>
                  <TableCell>$1,290</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Growth</TableCell>
                  <TableCell>3 weeks</TableCell>
                  <TableCell>$3,900</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Enterprise</TableCell>
                  <TableCell>5 weeks</TableCell>
                  <TableCell>$8,500+</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      );

    case "tabs":
      return (
        <Card className="panel-soft">
          <CardHeader>
            <CardTitle>Tabs Examples</CardTitle>
            <CardDescription>Segment related views without page reloads.</CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="overview">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="stack">Stack</TabsTrigger>
                <TabsTrigger value="delivery">Delivery</TabsTrigger>
              </TabsList>
              <TabsContent value="overview">
                <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">
                  Overview panel for quick solution summaries.
                </p>
              </TabsContent>
              <TabsContent value="stack">
                <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">
                  Stack panel for framework and infrastructure details.
                </p>
              </TabsContent>
              <TabsContent value="delivery">
                <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">
                  Delivery panel for timeline and milestone breakdown.
                </p>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      );

    default:
      return null;
  }
}

export function generateStaticParams() {
  return componentItems.map((item) => ({ component: item.slug }));
}

export async function generateMetadata({ params }: ComponentPageProps): Promise<Metadata> {
  const { component } = await params;

  if (!isComponentSlug(component)) {
    return {
      title: "Component Example",
    };
  }

  const current = componentItems.find((item) => item.slug === component);

  return {
    title: `${current?.label} Example`,
    description: current?.detail,
  };
}

export default async function StaticWebsiteComponentExamplePage({ params }: ComponentPageProps) {
  const { component } = await params;

  if (!isComponentSlug(component)) {
    notFound();
  }

  const current = componentItems.find((item) => item.slug === component);
  if (!current) {
    notFound();
  }

  return (
    <div className="space-y-6 pb-8">
      <header className="section-card rounded-2xl px-4 py-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-kicker">Examples Submenu</p>
            <h1 className="mt-2 text-2xl font-semibold text-primary">{current.label} Component Page</h1>
            <p className="mt-1 max-w-2xl text-sm text-muted">{current.detail}</p>
          </div>
          <Button asChild variant="outline" size="sm">
            <Link href="/preview/static-website">Back to Template Preview</Link>
          </Button>
        </div>
      </header>

      <nav className="section-card rounded-2xl p-3">
        <p className="px-1 text-xs uppercase tracking-[0.16em] text-muted">Examples Menu</p>
        <div className="mt-2 flex flex-wrap gap-2">
          {componentItems.map((item) => (
            <Link
              key={item.slug}
              href={`/preview/static-website/examples/${item.slug}`}
              className={item.slug === current.slug ? "chip-accent rounded-full px-3 py-1 text-xs" : "chip-neutral rounded-full px-3 py-1 text-xs"}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </nav>

      {renderComponentDemo(component)}

      <Card className="panel-soft">
        <CardHeader>
          <CardTitle>Usage Notes</CardTitle>
          <CardDescription>Where this component is typically used in the static template kit.</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          <Badge className="chip-violet">Landing Pages</Badge>
          <Badge className="chip-violet">Dashboard Blocks</Badge>
          <Badge className="chip-violet">Forms & Workflows</Badge>
        </CardContent>
      </Card>
    </div>
  );
}
