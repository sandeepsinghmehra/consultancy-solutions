import type { Metadata } from "next";
import Link from "next/link";
import { ScrollReveal } from "@/components/scroll-reveal";

const services = [
  {
    name: "AI Consulting",
    summary:
      "Strategic AI planning, architecture decisions, and delivery roadmaps aligned to measurable business goals.",
    outcomes: ["Use-case prioritization", "Roadmap definition", "Technical governance"],
  },
  {
    name: "Custom Software Development",
    summary:
      "Scalable products and internal platforms engineered with TypeScript-first architecture and cloud readiness.",
    outcomes: ["Modern front-end architecture", "API and service orchestration", "Secure deployment pipelines"],
  },
  {
    name: "Workflow Automation",
    summary:
      "Operational automation systems that remove repetitive work and accelerate internal throughput.",
    outcomes: ["Cross-tool automation", "Approval and routing logic", "Performance monitoring"],
  },
  {
    name: "LLM Integrations",
    summary:
      "Practical LLM adoption through retrieval workflows, guardrails, and production-safe orchestration.",
    outcomes: ["RAG pipelines", "Prompt architecture", "Model fallback strategy"],
  },
  {
    name: "Chatbot & Voice AI Systems",
    summary:
      "Conversational systems for customer support, sales qualification, and internal enablement.",
    outcomes: ["Multi-channel bot interfaces", "Voice automation flows", "CRM-ready integration"],
  },
  {
    name: "Data Analytics & Predictive Models",
    summary:
      "Decision-support systems with actionable dashboards and predictive intelligence components.",
    outcomes: ["Pipeline and dashboard setup", "Forecasting models", "Executive reporting layers"],
  },
  {
    name: "UI/UX Engineering",
    summary:
      "Conversion-focused, accessible interfaces with enterprise credibility and startup-level speed.",
    outcomes: ["Design systems", "User flow optimization", "Prototype-to-production handoff"],
  },
];

const deliveryModel = [
  "Discovery workshop and technical scope alignment",
  "Architecture and design sprint with reusable component strategy",
  "Agile delivery cycles with weekly stakeholder updates",
  "Launch support plus optimization backlog planning",
];

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore AI consulting, custom software development, workflow automation, LLM integrations, chatbot systems, analytics, and UI/UX engineering services.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card rounded-3xl p-6 md:p-10">
          <p className="section-kicker">Services</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
            End-to-End AI and Digital Engineering Services
          </h1>
          <p className="mt-5 max-w-3xl text-muted">
            Our service portfolio is designed for teams that need strategic AI
            direction and production-grade implementation support from one
            consultancy partner.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={50}>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article key={service.name} className="section-card rounded-2xl p-5">
              <h2 className="text-xl font-semibold text-primary">{service.name}</h2>
              <p className="mt-3 text-sm text-muted">{service.summary}</p>
              <ul className="mt-4 space-y-2 text-sm text-primary">
                {service.outcomes.map((outcome) => (
                  <li key={outcome} className="panel-soft rounded-lg px-3 py-2">
                    {outcome}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </section>
      </ScrollReveal>

      <ScrollReveal delay={90}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Delivery Framework</p>
          <h2 className="mt-3 text-3xl font-semibold text-primary">Timeline Section</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {deliveryModel.map((item, index) => (
              <article key={item} className="panel-soft rounded-xl p-4">
                <p className="accent-text text-xs uppercase tracking-[0.14em]">Phase {index + 1}</p>
                <p className="mt-2 text-sm text-primary">{item}</p>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={120}>
        <section className="section-card rounded-3xl p-7 md:p-10">
          <h2 className="page-heading text-3xl font-semibold text-primary md:text-4xl">
            Need a Service Combination Tailored to Your Stack?
          </h2>
          <p className="mt-3 max-w-3xl text-muted">
            We can combine consulting, software, and automation scopes into a
            single delivery package with clear milestones and outcomes.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/solutions" className="gradient-button px-5 py-3 text-sm">
              View Productized Solutions
            </Link>
            <Link href="/contact" className="outline-button px-5 py-3 text-sm">
              Start Consultation
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}
