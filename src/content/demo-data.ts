export const demoAccess = {
  defaultClientName: "Enterprise Pilot Client",
} as const;

export type PricingTier = "Starter" | "Growth" | "Enterprise";

export type DemoSolution = {
  id: string;
  name: string;
  category: "Static Website" | "CMS" | "Dashboard" | "SaaS" | "Dynamic App";
  summary: string;
  features: string[];
  techStack: string[];
  timeline: string;
  deliveryMilestones: string[];
  pricingTier: PricingTier;
  pricingLabel: string;
  previewType: "iframe" | "cms" | "admin" | "workspace";
  previewUrl?: string;
  downloadZipUrl?: string;
  status: "Preview Ready" | "Demo Active" | "In Demo" | "Pilot Mode";
};

export type DemoSidebarChildLink = {
  label: string;
  href: string;
};

export type DemoSidebarLink = {
  label: string;
  href?: string;
  children?: DemoSidebarChildLink[];
};

export const demoSidebarLinks: DemoSidebarLink[] = [
  { label: "Dashboard", href: "/demo" },
  { label: "Solutions Preview", href: "/demo/solutions" },
  { label: "CMS Demo", href: "/demo/cms" },
  { label: "Admin Panel Demo", href: "/demo/admin" },
  { label: "SaaS Workspace", href: "/demo/workspace" },
  {
    label: "UI Examples",
    children: [
      { label: "Static Preview", href: "/preview/static-website" },
      { label: "Examples Home", href: "/preview/static-website/examples" },
      { label: "Buttons", href: "/preview/static-website/examples/buttons" },
      { label: "Input", href: "/preview/static-website/examples/input" },
      { label: "Select", href: "/preview/static-website/examples/select" },
      { label: "Textarea", href: "/preview/static-website/examples/textarea" },
      { label: "Switch", href: "/preview/static-website/examples/switch" },
      { label: "Avatar", href: "/preview/static-website/examples/avatar" },
      { label: "Table", href: "/preview/static-website/examples/table" },
      { label: "Tabs", href: "/preview/static-website/examples/tabs" },
    ],
  },
];

export const analyticsCards = [
  { title: "Monthly Active Users", value: "18.4k", delta: "+12.3%" },
  { title: "Automation Runs", value: "142k", delta: "+21.8%" },
  { title: "Avg. Response Time", value: "1.9s", delta: "-0.4s" },
  { title: "Pipeline Reliability", value: "99.2%", delta: "+0.6%" },
] as const;

export const usageChartData = [
  { week: "W1", usage: 420, automation: 160 },
  { week: "W2", usage: 560, automation: 220 },
  { week: "W3", usage: 610, automation: 250 },
  { week: "W4", usage: 740, automation: 320 },
  { week: "W5", usage: 790, automation: 360 },
  { week: "W6", usage: 860, automation: 390 },
] as const;

export const projectStatusWidgets = [
  { project: "Website Template Suite", status: "In QA", progress: 78 },
  { project: "CMS Workspace Demo", status: "Ready for Review", progress: 92 },
  { project: "Admin Panel Framework", status: "In Build", progress: 63 },
  { project: "SaaS Billing Sandbox", status: "Planned", progress: 37 },
] as const;

export const aiAutomationMetrics = [
  { label: "Lead Qualification Accuracy", value: "94%" },
  { label: "Ticket Routing Precision", value: "91%" },
  { label: "Workflow Completion", value: "87%" },
  { label: "Cost Optimization", value: "32% Savings" },
] as const;

export const purchasedSolutions: DemoSolution[] = [
  {
    id: "sol-1",
    name: "Static Website Conversion Kit",
    category: "Static Website",
    summary: "High-performance marketing pages with enterprise trust sections.",
    features: [
      "Lighthouse-first architecture and pre-optimized assets",
      "On-page SEO schema and metadata automation",
      "Multi-industry landing page templates",
      "Lead-capture forms with CRM webhook stubs",
    ],
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    timeline: "7 days",
    deliveryMilestones: [
      "Day 1-2: Discovery and content mapping",
      "Day 3-5: Template implementation",
      "Day 6: QA and SEO checks",
      "Day 7: Delivery and handoff",
    ],
    pricingTier: "Starter",
    pricingLabel: "$1,290 one-time",
    previewType: "iframe",
    previewUrl: "/preview/static-website",
    downloadZipUrl: "/downloads/ai-consultancy-static-template.zip",
    status: "Preview Ready",
  },
  {
    id: "sol-2",
    name: "CMS Editorial Workspace",
    category: "CMS",
    summary: "Block-based editing and publishing workflow for content teams.",
    features: [
      "Composable page blocks with reusable templates",
      "Media library governance and tagging",
      "Role-based review and approval workflow",
      "Auto-generated SEO fields per content type",
    ],
    techStack: ["Next.js", "Node.js", "PostgreSQL", "Cloudinary"],
    timeline: "3 weeks",
    deliveryMilestones: [
      "Week 1: Content model + access roles",
      "Week 2: Block editor + preview layer",
      "Week 3: Workflow automation + QA",
    ],
    pricingTier: "Growth",
    pricingLabel: "$3,900 package",
    previewType: "cms",
    status: "Demo Active",
  },
  {
    id: "sol-3",
    name: "Admin Intelligence Dashboard",
    category: "Dashboard",
    summary: "Operational dashboards with usage, users, and role governance.",
    features: [
      "Real-time analytics card widgets",
      "Granular RBAC and permission presets",
      "Audit logs with event intelligence",
      "Operational alert thresholds and playbooks",
    ],
    techStack: ["React", "TypeScript", "Node.js", "Recharts"],
    timeline: "4 weeks",
    deliveryMilestones: [
      "Week 1: KPI model and layout",
      "Week 2: Auth and roles layer",
      "Week 3: Logs and settings modules",
      "Week 4: Final hardening and launch prep",
    ],
    pricingTier: "Growth",
    pricingLabel: "$4,800 package",
    previewType: "admin",
    status: "In Demo",
  },
  {
    id: "sol-4",
    name: "SaaS Workspace Starter",
    category: "SaaS",
    summary: "Tenant-ready product shell with billing, members, and settings.",
    features: [
      "Workspace-aware navigation and permissions",
      "Subscription plan and billing preview screens",
      "Team invite flows and seat management",
      "Foundational event telemetry hooks",
    ],
    techStack: ["Next.js", "Node.js", "Stripe", "Docker"],
    timeline: "5 weeks",
    deliveryMilestones: [
      "Week 1: Product architecture and tenancy model",
      "Week 2: Team and workspace operations",
      "Week 3: Billing and subscription flows",
      "Week 4-5: QA automation and deployment",
    ],
    pricingTier: "Enterprise",
    pricingLabel: "$8,500 package",
    previewType: "workspace",
    status: "Pilot Mode",
  },
];

export const solutionComparison = [
  {
    offer: "Static Website Conversion Kit",
    bestFor: "Launch campaigns",
    delivery: "7 days",
    support: "2 weeks",
    tier: "Starter",
  },
  {
    offer: "CMS Editorial Workspace",
    bestFor: "Content teams",
    delivery: "3 weeks",
    support: "30 days",
    tier: "Growth",
  },
  {
    offer: "Admin Intelligence Dashboard",
    bestFor: "Ops leadership",
    delivery: "4 weeks",
    support: "45 days",
    tier: "Growth",
  },
  {
    offer: "SaaS Workspace Starter",
    bestFor: "Product platforms",
    delivery: "5 weeks",
    support: "60 days",
    tier: "Enterprise",
  },
] as const;

export const pricingTierOptions: PricingTier[] = ["Starter", "Growth", "Enterprise"];

export const pricingMatrix = [
  {
    tier: "Starter",
    price: "$1,290 - $1,990",
    includes: ["Static templates", "Basic SEO", "Single workspace"],
  },
  {
    tier: "Growth",
    price: "$3,900 - $5,500",
    includes: ["CMS modules", "Analytics dashboards", "Role workflows"],
  },
  {
    tier: "Enterprise",
    price: "$8,500+",
    includes: ["SaaS architecture", "Advanced security", "Priority delivery"],
  },
] as const;

export const demoNotifications = [
  "Your pilot workspace refresh completed successfully.",
  "A guided walkthrough is available for CMS publishing flow.",
  "Usage analytics report was generated 5 minutes ago.",
] as const;

export const lockedFeatures = [
  "Live API Credentials",
  "Production Deployment Pipeline",
  "Advanced Security Policy Center",
] as const;

export const cmsBlocks = [
  "Hero Banner",
  "Feature Grid",
  "Social Proof Section",
  "Pricing Matrix",
  "Call-to-Action Footer",
] as const;

export const mediaLibrary = [
  { name: "product-hero.png", size: "2.4 MB", type: "Image" },
  { name: "client-logo-set.zip", size: "6.1 MB", type: "Asset Pack" },
  { name: "launch-demo.mp4", size: "44.8 MB", type: "Video" },
  { name: "workflow-diagram.svg", size: "380 KB", type: "Vector" },
] as const;

export const publishWorkflow = [
  { step: "Draft", owner: "Content Strategist", status: "Completed" },
  { step: "Review", owner: "Marketing Lead", status: "Completed" },
  { step: "Compliance", owner: "Operations", status: "In Progress" },
  { step: "Publish", owner: "Automation Bot", status: "Pending" },
] as const;

export const adminUsers = [
  { name: "Anita Rao", email: "anita@clientdemo.com", role: "Admin", status: "Active" },
  { name: "Jason Lee", email: "jason@clientdemo.com", role: "Editor", status: "Active" },
  { name: "Mina Patel", email: "mina@clientdemo.com", role: "Analyst", status: "Invited" },
  { name: "David Kim", email: "david@clientdemo.com", role: "Viewer", status: "Active" },
] as const;

export const rolePermissions = [
  { role: "Admin", manageUsers: true, publish: true, settings: true },
  { role: "Editor", manageUsers: false, publish: true, settings: false },
  { role: "Analyst", manageUsers: false, publish: false, settings: false },
  { role: "Viewer", manageUsers: false, publish: false, settings: false },
] as const;

export const activityLogs = [
  { action: "Changed role permissions", actor: "Anita Rao", at: "10:12 AM" },
  { action: "Reviewed CMS publish queue", actor: "Jason Lee", at: "09:46 AM" },
  { action: "Updated analytics threshold", actor: "System Bot", at: "08:31 AM" },
  { action: "Added new workspace member", actor: "Anita Rao", at: "Yesterday" },
] as const;

export const workspaceMembers = [
  { name: "Anita Rao", role: "Owner", seat: "Enterprise" },
  { name: "Jason Lee", role: "Product", seat: "Growth" },
  { name: "Mina Patel", role: "Marketing", seat: "Growth" },
  { name: "David Kim", role: "Finance", seat: "Starter" },
] as const;

export const billingHistory = [
  { invoice: "INV-1402", amount: "$1,490", status: "Paid", date: "Feb 01, 2026" },
  { invoice: "INV-1369", amount: "$1,490", status: "Paid", date: "Jan 01, 2026" },
  { invoice: "INV-1331", amount: "$1,190", status: "Paid", date: "Dec 01, 2025" },
] as const;

export const guidedTourSteps = [
  {
    title: "Start with KPI context",
    detail: "Review usage and automation cards to understand current opportunity.",
  },
  {
    title: "Open purchased solutions",
    detail: "Launch interactive previews to inspect each deliverable module.",
  },
  {
    title: "Validate operations setup",
    detail: "Check CMS workflow, admin permissions, and billing preview before sign-off.",
  },
] as const;
