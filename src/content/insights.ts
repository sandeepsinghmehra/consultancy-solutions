export type InsightPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  category: string;
  readTime: string;
  content: string[];
};

export const insightPosts: InsightPost[] = [
  {
    slug: "ai-consultancy-roadmap-2026",
    title: "AI Consultancy Roadmap for Product Teams in 2026",
    excerpt:
      "A practical framework for planning AI initiatives from business goals to production deployment.",
    publishedAt: "2026-02-01",
    category: "Strategy",
    readTime: "6 min read",
    content: [
      "Successful AI programs begin with operational priorities, not model selection. Teams that define measurable outcomes early deliver faster and reduce rework.",
      "A structured roadmap usually includes discovery, data and workflow mapping, pilot build, model orchestration, governance review, and production rollout.",
      "Consultancy-led delivery gives companies a shorter path to value by combining architecture planning, implementation standards, and execution accountability.",
    ],
  },
  {
    slug: "building-llm-automation-systems",
    title: "Building Reliable LLM Automation Systems",
    excerpt:
      "How to design dependable workflow automation with retrieval, guardrails, and observability.",
    publishedAt: "2026-01-21",
    category: "Engineering",
    readTime: "8 min read",
    content: [
      "Production LLM systems need orchestrated workflows, strong prompt strategy, fallback logic, and evaluation loops.",
      "Use vector retrieval for grounded responses, apply policy checks for risk-sensitive outputs, and track token cost plus latency from day one.",
      "Teams get better results when automation is deployed in phased releases, starting with high-volume, low-risk internal workflows.",
    ],
  },
  {
    slug: "enterprise-ai-ui-ux-patterns",
    title: "Enterprise AI UI/UX Patterns That Improve Adoption",
    excerpt:
      "Design principles for AI interfaces that support trust, explainability, and faster onboarding.",
    publishedAt: "2026-01-08",
    category: "Design",
    readTime: "5 min read",
    content: [
      "Enterprise AI products need clear system states, interpretable outputs, and strong confidence signaling for business users.",
      "The highest-performing interfaces combine guided defaults, progressive detail, and human-approval checkpoints before final actions.",
      "When UI patterns are combined with role-aware dashboards, companies see better activation and lower support burden.",
    ],
  },
];
