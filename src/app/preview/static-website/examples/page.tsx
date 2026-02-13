import type { Metadata } from "next";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const componentPages = [
  {
    slug: "buttons",
    label: "Buttons",
    detail: "Primary, outline, and ghost actions for CTA hierarchy.",
  },
  {
    slug: "input",
    label: "Input",
    detail: "Single-line text fields with themed borders and focus states.",
  },
  {
    slug: "select",
    label: "Select",
    detail: "Dropdown controls for plans, tiers, and categories.",
  },
  {
    slug: "textarea",
    label: "Textarea",
    detail: "Multi-line fields for requirements and long-form input.",
  },
  {
    slug: "switch",
    label: "Switch",
    detail: "Boolean toggles for settings and feature flags.",
  },
  {
    slug: "avatar",
    label: "Avatar",
    detail: "User identity and fallback initials for nav and dashboards.",
  },
  {
    slug: "table",
    label: "Table",
    detail: "Structured data grids for pricing and operational reports.",
  },
  {
    slug: "tabs",
    label: "Tabs",
    detail: "Segmented content navigation in cards and modals.",
  },
] as const;

export const metadata: Metadata = {
  title: "UI Examples",
  description: "Component submenu hub for static template UI examples.",
};

export default function StaticWebsiteExamplesHubPage() {
  return (
    <div className="space-y-6 pb-8">
      <section className="section-card rounded-3xl p-6 md:p-8">
        <p className="section-kicker">UI Examples</p>
        <h1 className="mt-3 text-3xl font-semibold text-primary md:text-4xl">
          Component Submenu Pages
        </h1>
        <p className="mt-3 max-w-3xl text-sm text-muted">
          Open any component page below to view dedicated examples. This submenu is separate from the page header.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Badge className="chip-accent">Dedicated Pages</Badge>
          <Badge className="chip-violet">Reusable shadcn/ui</Badge>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {componentPages.map((item) => (
          <Link key={item.slug} href={`/preview/static-website/examples/${item.slug}`}>
            <Card className="panel-soft-strong h-full transition-transform duration-200 hover:-translate-y-0.5">
              <CardHeader>
                <CardTitle>{item.label}</CardTitle>
                <CardDescription>{item.detail}</CardDescription>
              </CardHeader>
              <CardContent>
                <span className="chip-accent rounded-full px-2 py-1 text-xs">Open Page</span>
              </CardContent>
            </Card>
          </Link>
        ))}
      </section>

      <div className="flex justify-end">
        <Link href="/preview/static-website" className="outline-button px-4 py-2 text-sm">
          Back to Static Preview
        </Link>
      </div>
    </div>
  );
}
