import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, Layers3, Rocket, ShieldCheck, Sparkles } from "lucide-react";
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
import { TemplateDownloadDialog } from "@/components/demo/template-download-dialog";

const templateMenu = [
  { label: "Hero", href: "#hero" },
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
] as const;

const examplesSubmenu = [
  { label: "Buttons", href: "/preview/static-website/examples/buttons" },
  { label: "Input", href: "/preview/static-website/examples/input" },
  { label: "Select", href: "/preview/static-website/examples/select" },
  { label: "Textarea", href: "/preview/static-website/examples/textarea" },
  { label: "Switch", href: "/preview/static-website/examples/switch" },
  { label: "Avatar", href: "/preview/static-website/examples/avatar" },
  { label: "Table", href: "/preview/static-website/examples/table" },
  { label: "Tabs", href: "/preview/static-website/examples/tabs" },
] as const;

const trustPills = ["SEO-Ready", "Mobile Optimized", "Fast Loading", "UI Kit Included"];

const templateFeatures = [
  {
    title: "Modern SaaS Hero",
    detail: "Bold headline, trust chips, and dual CTA flow for conversion-first messaging.",
  },
  {
    title: "Service + Solution Blocks",
    detail: "Reusable card grids and benefit highlights for consultancy product pages.",
  },
  {
    title: "Lead Generation Form",
    detail: "Conversion-ready contact form layout designed for CRM and campaign tracking.",
  },
  {
    title: "Visual Proof Sections",
    detail: "Testimonials, case outcomes, and trust badges with clean hierarchy.",
  },
] as const;

const pricingRows = [
  { tier: "Starter", delivery: "5-7 days", fit: "Landing + contact page", price: "$1,290" },
  { tier: "Growth", delivery: "2-3 weeks", fit: "Multi-page marketing website", price: "$3,900" },
  { tier: "Enterprise", delivery: "4+ weeks", fit: "Template + dashboard starter", price: "$8,500+" },
] as const;

const faqItems = [
  {
    q: "Is this a separate template from my live company website?",
    a: "Yes. This preview is a standalone static template concept and does not reuse your live website brand layout.",
  },
  {
    q: "Can I customize sections before delivery?",
    a: "Yes. You can request section and style changes before final handoff.",
  },
  {
    q: "What is included in the ZIP package?",
    a: "Template HTML, CSS, JS starter files, and a setup README for deployment.",
  },
] as const;

export const metadata: Metadata = {
  title: "Static Template Preview",
  description:
    "Standalone static website template preview with reusable shadcn component examples and downloadable ZIP package.",
};

export default function StaticWebsitePreviewPage() {
  return (
    <div className="space-y-8 pb-8">
      <header className="section-card sticky top-2 z-20 rounded-2xl px-4 py-3 backdrop-blur-xl sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="section-kicker">Template Demo</p>
            <p className="text-sm font-semibold text-primary">NovaFrame Static Website Kit</p>
          </div>

          <nav className="flex flex-wrap items-center gap-1">
            {templateMenu.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-item rounded-lg px-3 py-1.5 text-xs font-medium uppercase tracking-[0.08em]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <TemplateDownloadDialog projectId="static" triggerLabel="Download ZIP" triggerSize="sm" />
        </div>
      </header>

      <section id="hero" className="section-card soft-grid rounded-3xl px-6 py-10 md:px-10">
        <p className="section-kicker">Standalone Static Website</p>
        <h1 className="page-heading mt-4 max-w-4xl text-4xl font-semibold text-primary md:text-5xl">
          Premium Template for Consultancy Services
        </h1>
        <p className="mt-4 max-w-3xl text-muted">
          This is a separate template preview designed for clients who buy the Static Website Conversion Kit. It
          includes reusable shadcn-based UI components with your custom visual theme layer.
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {trustPills.map((pill) => (
            <Badge key={pill} className="chip-accent">
              {pill}
            </Badge>
          ))}
        </div>

        <div className="mt-7 flex flex-wrap gap-3">
          <TemplateDownloadDialog projectId="static" triggerLabel="Download Template ZIP" />
          <Button asChild variant="outline">
            <a href="#components">View UI Components</a>
          </Button>
        </div>
      </section>

      <section id="features" className="grid gap-4 md:grid-cols-2">
        {templateFeatures.map((item) => (
          <Card key={item.title} className="panel-soft-strong">
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted">{item.detail}</p>
            </CardContent>
          </Card>
        ))}
      </section>

      <section id="components" className="section-card rounded-3xl p-6 md:p-8">
        <div className="mb-4 flex items-center justify-between gap-2">
          <div>
            <p className="section-kicker">UI Examples</p>
            <h2 className="mt-2 text-2xl font-semibold text-primary md:text-3xl">
              shadcn/ui Components + Theme Extensions
            </h2>
          </div>
          <Badge className="chip-violet">Reusable UI Kit</Badge>
        </div>

        <div className="panel-soft mb-4 rounded-xl p-3">
          <p className="text-xs uppercase tracking-[0.16em] text-muted">UI Examples Submenus</p>
          <div className="mt-2 flex flex-wrap gap-2">
            {examplesSubmenu.map((item) => (
              <Link href={item.href} className="chip-accent rounded-full px-3 py-1 text-xs" key={item.href}>
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <Tabs defaultValue="actions">
          <TabsList>
            <TabsTrigger value="actions">Actions</TabsTrigger>
            <TabsTrigger value="forms">Forms</TabsTrigger>
            <TabsTrigger value="data">Data</TabsTrigger>
          </TabsList>

          <TabsContent value="actions" id="comp-actions" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="panel-soft">
                <CardHeader>
                  <CardTitle className="inline-flex items-center gap-2 text-lg">
                    <Sparkles className="h-4 w-4 accent-text" />
                    Buttons + Badges
                  </CardTitle>
                  <CardDescription>Primary, outline, ghost, and semantic chips.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    <Button>Primary Action</Button>
                    <Button variant="outline">Secondary</Button>
                    <Button variant="ghost">Ghost</Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="chip-accent">AI Ready</Badge>
                    <Badge className="chip-violet">SaaS</Badge>
                    <Badge variant="outline">Reusable</Badge>
                  </div>
                </CardContent>
              </Card>

              <Card className="panel-soft">
                <CardHeader>
                  <CardTitle className="inline-flex items-center gap-2 text-lg">
                    <Rocket className="h-4 w-4 accent-text" />
                    Feature Cards
                  </CardTitle>
                  <CardDescription>Extended glass cards with accent borders and shadows.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">Reusable hero and CTA sections</p>
                  <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">Dynamic trust and proof blocks</p>
                  <p className="panel-soft rounded-lg px-3 py-2 text-sm text-primary">Accessible responsive layout patterns</p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="forms" id="comp-forms" className="space-y-4">
            <Card className="panel-soft">
              <CardHeader>
                <CardTitle className="inline-flex items-center gap-2 text-lg">
                  <Layers3 className="h-4 w-4 accent-text" />
                  Form Component Set
                </CardTitle>
                <CardDescription>Input, select, textarea, switch, and CTA group.</CardDescription>
              </CardHeader>
              <CardContent className="grid gap-3 md:grid-cols-2">
                <Input defaultValue="Static Template Inquiry" aria-label="Project name" />
                <Select defaultValue="growth">
                  <SelectTrigger aria-label="Budget">
                    <SelectValue placeholder="Select budget" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="starter">$1k - $3k</SelectItem>
                    <SelectItem value="growth">$3k - $8k</SelectItem>
                    <SelectItem value="enterprise">$8k+</SelectItem>
                  </SelectContent>
                </Select>
                <Textarea
                  className="md:col-span-2"
                  defaultValue="Need a static template with services, pricing, and component examples for fast launch."
                />
                <div className="panel-soft md:col-span-2 flex items-center justify-between rounded-lg px-3 py-2">
                  <p className="text-sm text-primary">Enable lead routing automation</p>
                  <Switch checked />
                </div>
                <div className="md:col-span-2 flex flex-wrap gap-2">
                  <Button>Submit Request</Button>
                  <Button variant="outline">Schedule Call</Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="data" id="comp-data" className="space-y-4">
            <Card className="panel-soft">
              <CardHeader>
                <CardTitle className="inline-flex items-center gap-2 text-lg">
                  <ShieldCheck className="h-4 w-4 accent-text" />
                  Table + Delivery Snapshot
                </CardTitle>
                <CardDescription>Reusable data table style for services and pricing tiers.</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Tier</TableHead>
                      <TableHead>Delivery</TableHead>
                      <TableHead>Best Fit</TableHead>
                      <TableHead>Price</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pricingRows.map((row) => (
                      <TableRow key={row.tier}>
                        <TableCell className="font-semibold text-primary">{row.tier}</TableCell>
                        <TableCell>{row.delivery}</TableCell>
                        <TableCell>{row.fit}</TableCell>
                        <TableCell>{row.price}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="mt-6 space-y-4">
          <p className="section-kicker">Component Details</p>
          <div className="grid gap-4 md:grid-cols-2">
            <Card id="example-input" className="panel-soft">
              <CardHeader>
                <CardTitle className="text-lg">Input</CardTitle>
                <CardDescription>Text input with themed border, focus ring, and placeholder styles.</CardDescription>
              </CardHeader>
              <CardContent>
                <Input defaultValue="Client demo field value" aria-label="Input component demo" />
              </CardContent>
            </Card>

            <Card id="example-select" className="panel-soft">
              <CardHeader>
                <CardTitle className="text-lg">Select</CardTitle>
                <CardDescription>Dropdown with custom surface and active item styling.</CardDescription>
              </CardHeader>
              <CardContent>
                <Select defaultValue="growth">
                  <SelectTrigger aria-label="Select component demo">
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="starter">Starter</SelectItem>
                    <SelectItem value="growth">Growth</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              </CardContent>
            </Card>

            <Card id="example-textarea" className="panel-soft">
              <CardHeader>
                <CardTitle className="text-lg">Textarea</CardTitle>
                <CardDescription>Multi-line input area for requirement capture and briefs.</CardDescription>
              </CardHeader>
              <CardContent>
                <Textarea
                  defaultValue="Need additional landing sections with timeline and FAQ blocks."
                  aria-label="Textarea component demo"
                />
              </CardContent>
            </Card>

            <Card id="example-switch" className="panel-soft">
              <CardHeader>
                <CardTitle className="text-lg">Switch</CardTitle>
                <CardDescription>Toggle for feature flags and options in settings panels.</CardDescription>
              </CardHeader>
              <CardContent className="panel-soft flex items-center justify-between rounded-lg px-3 py-2">
                <p className="text-sm text-primary">Enable dark mode preview</p>
                <Switch checked />
              </CardContent>
            </Card>

            <Card id="example-avatar" className="panel-soft md:col-span-2">
              <CardHeader>
                <CardTitle className="text-lg">Avatar</CardTitle>
                <CardDescription>User identity component styled for dashboards and nav profiles.</CardDescription>
              </CardHeader>
              <CardContent className="flex items-center gap-3">
                <Avatar>
                  <AvatarFallback>NF</AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-semibold text-primary">NovaFrame Admin</p>
                  <p className="text-sm text-muted">Role: Preview Owner</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section id="pricing" className="section-card rounded-3xl p-6 md:p-8">
        <p className="section-kicker">Pricing Snapshot</p>
        <h2 className="mt-3 text-3xl font-semibold text-primary">Template Package Tiers</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {pricingRows.map((row) => (
            <article key={row.tier} className="panel-soft rounded-xl p-4">
              <p className="text-lg font-semibold text-primary">{row.tier}</p>
              <p className="mt-1 text-sm text-muted">{row.fit}</p>
              <p className="mt-2 text-sm text-primary">Delivery: {row.delivery}</p>
              <p className="accent-text-strong mt-1 text-xl font-semibold">{row.price}</p>
              <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
                <CheckCircle2 className="h-4 w-4 accent-text" />
                ZIP package included
              </p>
            </article>
          ))}
        </div>
      </section>

      <section id="faq" className="section-card rounded-3xl p-6 md:p-8">
        <p className="section-kicker">FAQ</p>
        <h2 className="mt-3 text-3xl font-semibold text-primary">Common Questions</h2>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {faqItems.map((item) => (
            <article key={item.q} className="panel-soft rounded-xl p-4">
              <p className="text-sm font-semibold text-primary">{item.q}</p>
              <p className="mt-2 text-sm text-muted">{item.a}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-card rounded-3xl p-7 text-center md:p-9">
        <h2 className="page-heading text-3xl font-semibold text-primary md:text-4xl">
          Buy Template and Download ZIP Instantly
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-muted">
          This static demo is separate from your main company website. It is a product template preview for delivery.
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <TemplateDownloadDialog projectId="static" triggerLabel="Download ZIP Package" />
          <Button asChild variant="outline">
            <a href="#hero">Back to Top</a>
          </Button>
        </div>
      </section>
    </div>
  );
}
