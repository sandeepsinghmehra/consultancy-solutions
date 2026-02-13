import type { Metadata } from "next";
import Link from "next/link";
import { PricingCalculator } from "@/components/pricing-calculator";
import { ScrollReveal } from "@/components/scroll-reveal";
import { TestimonialSlider } from "@/components/testimonial-slider";
import { siteConfig } from "@/config/site";

const trustBadges = [
  "ISO-Aligned Delivery",
  "SOC2-Ready Architecture",
  "AWS & GCP Deployments",
  "Enterprise Security Patterns",
];

const clientLogos = ["NovaTech", "Vertex Labs", "ScaleForge", "BlueOrbit", "Nexus Agency"];
const scrollingClientLogos = [...clientLogos, ...clientLogos];

const aiServices = [
  {
    title: "AI Consulting",
    description:
      "Roadmapping, architecture guidance, and implementation plans tailored to business outcomes.",
  },
  {
    title: "Workflow Automation",
    description:
      "Automate sales, support, and operations with resilient systems powered by LLM orchestration.",
  },
  {
    title: "LLM Integrations",
    description:
      "Embed GPT-powered workflows and retrieval pipelines into your applications and internal tools.",
  },
  {
    title: "Custom Software",
    description:
      "Build scalable products, admin systems, and dashboards with modern TypeScript foundations.",
  },
];

const stackItems = [
  "TypeScript",
  "React / Next.js",
  "Node.js",
  "Python AI Services",
  "Vector Databases",
  "LangChain / LLM Orchestration",
  "Cloud: AWS / GCP",
  "Docker Deployments",
];

const dashboardStats = [
  { label: "Automated workflows launched", value: "120+" },
  { label: "Average delivery acceleration", value: "43%" },
  { label: "Production AI systems supported", value: "70+" },
  { label: "Global project coverage", value: "18 countries" },
];

const caseStudies = [
  {
    title: "AI Customer Support Platform",
    outcome: "Reduced manual response load by 61% in 8 weeks.",
    tags: ["LLM", "RAG", "Voice AI"],
  },
  {
    title: "Enterprise Workflow Automation",
    outcome: "Consolidated 12 operations into one orchestration pipeline.",
    tags: ["Node.js", "Python", "AWS"],
  },
  {
    title: "SaaS Starter For B2B Agency",
    outcome: "Launched white-label platform in 5 weeks with role-based dashboard.",
    tags: ["Next.js", "Docker", "Analytics"],
  },
];

const timeline = [
  { phase: "Discovery", detail: "Business goals, process audit, and data readiness mapping." },
  { phase: "Design & Architecture", detail: "System blueprint, UX direction, and stack selection." },
  { phase: "Build Sprint", detail: "AI integrations, product modules, and automation workflows." },
  { phase: "Launch & Scale", detail: "Monitoring, optimization, and growth iteration cycles." },
];

const pricingTiers = [
  {
    name: "Starter",
    price: "$4.2k+",
    focus: "MVP consultancy sprint",
    features: ["AI strategy workshop", "1 workflow automation", "Delivery blueprint"],
  },
  {
    name: "Growth",
    price: "$8.9k+",
    focus: "Product + automation package",
    features: ["Multi-flow automation", "LLM integration support", "Dashboard foundation"],
  },
  {
    name: "Enterprise",
    price: "$16.5k+",
    focus: "End-to-end AI transformation",
    features: ["Advanced orchestration", "Security/governance alignment", "Dedicated consulting squad"],
  },
];

const testimonials = [
  {
    name: "Elena Park",
    role: "COO",
    company: "Vertex Labs",
    quote:
      "The team blended enterprise rigor with startup speed. Our automation roadmap went from concept to production in under two months.",
  },
  {
    name: "Marcus Hale",
    role: "Founder",
    company: "Nexus Agency",
    quote:
      "We launched a white-label SaaS platform with reusable modules and AI workflows that our clients adopted immediately.",
  },
  {
    name: "Priya Menon",
    role: "Head of Product",
    company: "BlueOrbit",
    quote:
      "Their consultancy model is deeply execution-oriented. Strategy, UX, engineering, and deployment felt fully aligned.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteConfig.siteUrl}/#org`,
      name: siteConfig.companyName,
      url: siteConfig.siteUrl,
      sameAs: [],
    },
    {
      "@type": "ProfessionalService",
      name: siteConfig.companyName,
      serviceType: [
        "AI Consulting",
        "Custom Software Development",
        "Workflow Automation",
        "LLM Integrations",
      ],
      areaServed: "Global",
    },
  ],
};

export const metadata: Metadata = {
  title: "Home",
  description:
    "AI-Driven Consultancy and Digital Solutions for startups, agencies, and enterprises. Build faster with automation, scalable apps, and ready systems.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card soft-grid relative overflow-hidden rounded-3xl px-6 py-12 md:px-10 md:py-16">
          <span className="orb -right-20 top-0 h-60 w-60 bg-cyan-400/25" />
          <span className="orb -left-8 bottom-0 h-56 w-56 bg-violet-400/20" />
          <p className="section-kicker">Premium AI Consultancy</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-6xl">
            AI-Driven Consultancy <span className="gradient-text">& Digital Solutions</span>
          </h1>
          <p className="mt-5 max-w-3xl text-base text-muted md:text-lg">
            We deliver AI-powered software, automation systems, and
            ready-to-deploy digital products for startups, agencies, and
            enterprise teams that need speed without sacrificing quality.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/contact" className="gradient-button px-5 py-3 text-sm">
              Book Consultation
            </Link>
            <Link href="/solutions" className="outline-button px-5 py-3 text-sm">
              View Solutions
            </Link>
          </div>

          <div className="mt-9 grid gap-3 md:grid-cols-4">
            {trustBadges.map((badge) => (
              <div key={badge} className="panel-soft-strong rounded-xl px-4 py-3 text-sm text-primary">
                {badge}
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={40}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Trusted By Product-Led Teams</p>
          <div className="marquee mt-4" aria-label="Trusted client logos">
            <div className="marquee-track-ltr flex w-max flex-nowrap gap-3 whitespace-nowrap">
              {scrollingClientLogos.map((logo, index) => (
                <div
                  key={`${logo}-${index}`}
                  className="panel-soft marquee-item inline-flex min-w-44 flex-none items-center justify-center rounded-xl px-4 py-3 text-sm font-semibold text-primary"
                >
                  {logo}
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={80}>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {aiServices.map((service) => (
            <article key={service.title} className="section-card rounded-2xl p-5">
              <h2 className="text-xl font-semibold text-primary">{service.title}</h2>
              <p className="mt-3 text-sm text-muted">{service.description}</p>
            </article>
          ))}
        </section>
      </ScrollReveal>

      <ScrollReveal delay={110}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <div className="grid gap-7 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <p className="section-kicker">Technology Stack</p>
              <h2 className="page-heading mt-3 text-3xl font-semibold text-primary md:text-4xl">
                Modern TypeScript + AI Infrastructure
              </h2>
              <p className="mt-3 max-w-2xl text-muted">
                Our delivery stack is optimized for reliability, developer
                velocity, and AI-native product experiences.
              </p>
              <ul className="mt-5 grid gap-2 text-sm text-primary sm:grid-cols-2">
                {stackItems.map((item) => (
                  <li key={item} className="panel-soft rounded-lg px-3 py-2">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="mb-2 text-sm font-medium text-muted">Code Preview Block</p>
              <pre className="code-preview">
                <code>{`const pipeline = new OrchestrationFlow({
  model: "gpt-4.1",
  retriever: "vector-db",
  tools: ["crm_sync", "ticket_router"],
  deploy: { cloud: "aws", container: "docker" },
});

pipeline.run({ intent: "qualify lead" });`}</code>
              </pre>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={130}>
        <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((item) => (
            <article key={item.label} className="section-card rounded-2xl p-5">
              <p className="text-3xl font-semibold text-primary">{item.value}</p>
              <p className="mt-2 text-sm text-muted">{item.label}</p>
            </article>
          ))}
        </section>
      </ScrollReveal>

      <ScrollReveal delay={150}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <div className="mb-6">
            <p className="section-kicker">Case Studies</p>
            <h2 className="mt-3 text-3xl font-semibold text-primary">Recent Delivery Outcomes</h2>
          </div>
          <div className="grid gap-4 lg:grid-cols-3">
            {caseStudies.map((study) => (
              <article key={study.title} className="panel-soft rounded-2xl p-5">
                <h3 className="text-lg font-semibold text-primary">{study.title}</h3>
                <p className="mt-3 text-sm text-muted">{study.outcome}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {study.tags.map((tag) => (
                    <span key={tag} className="chip-accent rounded-full px-2 py-1 text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={170}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Consulting Methodology</p>
          <h2 className="mt-3 text-3xl font-semibold text-primary">Timeline Section</h2>
          <div className="mt-6 grid gap-3 md:grid-cols-4">
            {timeline.map((item) => (
              <article key={item.phase} className="panel-soft rounded-xl p-4">
                <p className="text-sm font-semibold text-primary">{item.phase}</p>
                <p className="mt-2 text-sm text-muted">{item.detail}</p>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={190}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Pricing Table</p>
          <div className="pricing-grid mt-5">
            {pricingTiers.map((tier) => (
              <article key={tier.name} className="panel-soft rounded-2xl p-5">
                <p className="text-lg font-semibold text-primary">{tier.name}</p>
                <p className="accent-text-strong mt-1 text-2xl font-semibold">{tier.price}</p>
                <p className="mt-2 text-sm text-muted">{tier.focus}</p>
                <ul className="mt-4 space-y-2 text-sm text-primary">
                  {tier.features.map((feature) => (
                    <li key={feature} className="panel-soft-strong rounded-lg px-3 py-2">
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={220}>
        <PricingCalculator />
      </ScrollReveal>

      <ScrollReveal delay={240}>
        <TestimonialSlider items={testimonials} />
      </ScrollReveal>

      <ScrollReveal delay={260}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <p className="section-kicker">Feature Comparison</p>
          <h2 className="mt-3 text-3xl font-semibold text-primary">Comparison Table</h2>
          <div className="panel-soft mt-5 overflow-hidden rounded-2xl">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>Starter</th>
                  <th>Growth</th>
                  <th>Enterprise</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>AI Architecture Blueprint</td>
                  <td>Included</td>
                  <td>Included</td>
                  <td>Included</td>
                </tr>
                <tr>
                  <td>LLM Workflow Orchestration</td>
                  <td>Basic</td>
                  <td>Advanced</td>
                  <td>Advanced + Custom</td>
                </tr>
                <tr>
                  <td>Deployment Support</td>
                  <td>Advisory</td>
                  <td>Implementation</td>
                  <td>Full Managed Rollout</td>
                </tr>
                <tr>
                  <td>Post-Launch Optimization</td>
                  <td>2 weeks</td>
                  <td>4 weeks</td>
                  <td>8+ weeks</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={280}>
        <section className="section-card rounded-3xl p-7 text-center md:p-10">
          <p className="section-kicker">Final CTA</p>
          <h2 className="page-heading mt-3 text-3xl font-semibold text-primary md:text-4xl">
            Build AI-Ready Digital Products With a High-Execution Consultancy Team
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-muted">
            We combine enterprise trust, startup agility, and modern technology
            stacks to ship outcomes you can measure.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/contact" className="gradient-button px-5 py-3 text-sm">
              Book Consultation
            </Link>
            <Link href="/marketplace" className="outline-button px-5 py-3 text-sm">
              Browse Templates Marketplace
            </Link>
          </div>
        </section>
      </ScrollReveal>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
    </div>
  );
}
