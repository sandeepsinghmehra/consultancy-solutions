export type PricingTier = "Starter" | "Growth" | "Enterprise";

export type SolutionCategory =
  | "Static Websites"
  | "Dynamic Apps"
  | "CMS Systems"
  | "SaaS Starter Kits"
  | "Dashboards";

export type Solution = {
  id: string;
  name: string;
  category: SolutionCategory;
  description: string;
  features: string[];
  techStack: string[];
  deliveryTimeline: string;
  pricingTier: PricingTier;
};

export const solutions: Solution[] = [
  {
    id: "static-web-presence",
    name: "Static Website Solutions",
    category: "Static Websites",
    description:
      "SEO-ready, high-performance marketing websites with premium UI and conversion structure.",
    features: [
      "Core Web Vitals optimized pages",
      "Structured metadata and schema setup",
      "Reusable page blocks and conversion sections",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS"],
    deliveryTimeline: "5-10 business days",
    pricingTier: "Starter",
  },
  {
    id: "dynamic-business-app",
    name: "Dynamic Business Apps",
    category: "Dynamic Apps",
    description:
      "Scalable applications for operations, customer workflows, and business automation.",
    features: [
      "Role-based access and workspace model",
      "Custom APIs and workflow orchestration",
      "Analytics-friendly architecture",
    ],
    techStack: ["React", "Node.js", "PostgreSQL"],
    deliveryTimeline: "3-5 weeks",
    pricingTier: "Growth",
  },
  {
    id: "cms-command-center",
    name: "CMS Command Systems",
    category: "CMS Systems",
    description:
      "Content management platforms for publishing, governance, and campaign velocity.",
    features: [
      "Component-based content models",
      "Editorial workflow and preview setup",
      "Localization and permissions baseline",
    ],
    techStack: ["Next.js", "Headless CMS", "TypeScript"],
    deliveryTimeline: "2-4 weeks",
    pricingTier: "Growth",
  },
  {
    id: "saas-launch-kit",
    name: "SaaS Launch Kits",
    category: "SaaS Starter Kits",
    description:
      "Production-minded SaaS starter systems for faster go-to-market cycles.",
    features: [
      "Authentication and onboarding foundations",
      "Billing-ready architecture pattern",
      "Scalable app shell with modular UI",
    ],
    techStack: ["Next.js", "Node.js", "Docker"],
    deliveryTimeline: "4-7 weeks",
    pricingTier: "Enterprise",
  },
  {
    id: "exec-ops-dashboard",
    name: "Executive Ops Dashboards",
    category: "Dashboards",
    description:
      "Insight-rich dashboard systems with reporting, controls, and KPI monitoring.",
    features: [
      "Custom KPI cards and reporting widgets",
      "Data connectors and pipeline hooks",
      "Role-aware views for decision makers",
    ],
    techStack: ["React", "TypeScript", "Charting Libraries"],
    deliveryTimeline: "2-4 weeks",
    pricingTier: "Starter",
  },
  {
    id: "ai-service-dashboard",
    name: "AI Service Control Dashboards",
    category: "Dashboards",
    description:
      "Operational control panel for AI integrations, agent workflows, and model insights.",
    features: [
      "Prompt and response monitoring",
      "Automation status with alerting hooks",
      "Usage and cost observability panels",
    ],
    techStack: ["Next.js", "Python Services", "Vector DB"],
    deliveryTimeline: "4-6 weeks",
    pricingTier: "Enterprise",
  },
];
