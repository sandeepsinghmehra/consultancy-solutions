import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";

const solutions = [
  {
    name: "Static Website Templates",
    description: "High-performance, SEO-ready marketing websites for rapid launch cycles.",
    features: ["Lighthouse-focused architecture", "Reusable page sections", "Metadata and schema-ready setup"],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    deliveryTime: "5-10 business days",
    pricing: "Starter Tier",
  },
  {
    name: "Dynamic Web Apps",
    description: "Interactive apps with user roles, data workflows, and scalable front-end systems.",
    features: ["Authentication baseline", "Dashboard UI components", "API-ready modular architecture"],
    techStack: ["React", "Node.js", "PostgreSQL"],
    deliveryTime: "3-5 weeks",
    pricing: "Growth Tier",
  },
  {
    name: "Ready CMS Solutions",
    description: "Content-managed architectures for blogs, insights, and enterprise publishing systems.",
    features: ["Structured content model", "Editorial workflow", "Reusable CMS blocks"],
    techStack: ["Next.js", "Headless CMS", "TypeScript"],
    deliveryTime: "2-4 weeks",
    pricing: "Growth Tier",
  },
  {
    name: "E-commerce Systems",
    description: "Commerce-ready storefronts with conversion-focused UX and operational tooling.",
    features: ["Catalog and checkout flows", "Promo and pricing logic", "Analytics and event tracking"],
    techStack: ["Next.js", "Node.js", "Payment APIs"],
    deliveryTime: "4-6 weeks",
    pricing: "Growth / Enterprise",
  },
  {
    name: "Admin Dashboards",
    description: "Role-based dashboards for operations, reporting, and workflow management.",
    features: ["KPI cards and widgets", "Permission-aware modules", "Search and filtering controls"],
    techStack: ["React", "TypeScript", "Charting + API layer"],
    deliveryTime: "2-4 weeks",
    pricing: "Starter / Growth",
  },
  {
    name: "SaaS Starter Kits",
    description: "Launch-ready SaaS foundations including auth, billing-ready structure, and team workflows.",
    features: ["Account and workspace model", "Subscription-ready flow", "Scalable app shell"],
    techStack: ["Next.js", "Node.js", "Docker"],
    deliveryTime: "4-7 weeks",
    pricing: "Enterprise Tier",
  },
  {
    name: "Agency Whitelabel Platforms",
    description: "Resell-ready multi-client platforms for agencies with brandable modules.",
    features: ["Whitelabel architecture", "Tenant-ready organization", "Agency delivery dashboard"],
    techStack: ["Next.js", "Node.js", "Cloud deployment"],
    deliveryTime: "5-8 weeks",
    pricing: "Enterprise Tier",
  },
];

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Productized offers including static templates, dynamic web apps, CMS solutions, ecommerce systems, dashboards, SaaS starter kits, and whitelabel platforms.",
  alternates: {
    canonical: "/solutions",
  },
};

export default function SolutionsPage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card rounded-3xl p-6 md:p-10">
          <p className="section-kicker">Productized Offers</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
            Ready-to-Deploy Solutions For Fast, Reliable Digital Delivery
          </h1>
          <p className="mt-5 max-w-3xl text-muted">
            Select a solution package that fits your business model and
            timeline, then tailor it to your brand, workflows, and integrations.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={40}>
        <section className="grid gap-4 xl:grid-cols-2">
          {solutions.map((solution) => (
            <article key={solution.name} className="section-card rounded-2xl p-6">
              <h2 className="text-2xl font-semibold text-primary">{solution.name}</h2>
              <p className="mt-2 text-sm text-muted">{solution.description}</p>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="accent-text text-xs uppercase tracking-[0.14em]">Features</p>
                  <ul className="mt-2 space-y-2 text-sm text-primary">
                    {solution.features.map((item) => (
                      <li key={item} className="panel-soft rounded-lg px-3 py-2">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="accent-text text-xs uppercase tracking-[0.14em]">Tech Stack</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {solution.techStack.map((tech) => (
                      <span key={tech} className="chip-violet rounded-full px-2 py-1 text-xs">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="mt-4 text-sm text-primary">
                    <span className="font-semibold">Delivery Time:</span> {solution.deliveryTime}
                  </p>
                  <p className="mt-1 text-sm text-primary">
                    <span className="font-semibold">Pricing Tier:</span> {solution.pricing}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <Link
                      href="/demo/access?next=/demo/solutions"
                      className="gradient-button px-4 py-2 text-sm"
                    >
                      Demo Preview
                    </Link>
                    <Link href="/contact" className="outline-button px-4 py-2 text-sm">
                      Request Proposal
                    </Link>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Comparison Table</p>
          <h2 className="mt-3 text-3xl font-semibold text-primary">Solution Fit Snapshot</h2>
          <div className="panel-soft mt-5 overflow-hidden rounded-2xl">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Solution Type</th>
                  <th>Speed</th>
                  <th>Customization</th>
                  <th>Best For</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Static Templates</td>
                  <td>Very High</td>
                  <td>Medium</td>
                  <td>Marketing launches</td>
                </tr>
                <tr>
                  <td>Dynamic Apps</td>
                  <td>Medium</td>
                  <td>High</td>
                  <td>Operational platforms</td>
                </tr>
                <tr>
                  <td>SaaS Starter Kits</td>
                  <td>High</td>
                  <td>High</td>
                  <td>Product MVPs and growth</td>
                </tr>
                <tr>
                  <td>Agency Whitelabel</td>
                  <td>Medium</td>
                  <td>High</td>
                  <td>Multi-client delivery teams</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
