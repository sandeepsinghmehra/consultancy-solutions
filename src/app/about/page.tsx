import type { Metadata } from "next";
import Image from "next/image";
import { ScrollReveal } from "@/components/scroll-reveal";
import { siteConfig } from "@/config/site";

const missionPillars = [
  {
    title: "Mission",
    detail:
      "Empower organizations to deploy practical AI solutions that improve speed, quality, and decision confidence.",
  },
  {
    title: "AI Innovation Focus",
    detail:
      "Bridge advanced AI capabilities with grounded delivery standards so teams can move from experiment to production reliably.",
  },
  {
    title: "Global Delivery Model",
    detail:
      "Distributed consulting and engineering teams aligned around timezone-friendly execution and transparent communication.",
  },
];

const methodology = [
  "Context and business objective discovery",
  "AI opportunity mapping and ROI framing",
  "Solution architecture and sprint planning",
  "Iterative build, validation, and deployment",
  "Performance tuning and capability transfer",
];

const expertise = [
  "AI product strategy and system architecture",
  "LLM operations, retrieval workflows, and automation design",
  "Full-stack web platforms and SaaS application engineering",
  "UX systems for enterprise and operational software",
];

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about our mission, AI innovation focus, consulting methodology, team expertise, and global delivery model.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card rounded-3xl p-6 md:p-10">
          <p className="section-kicker">About</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
            Enterprise Trust. Startup Agility. AI-First Execution.
          </h1>
          <p className="mt-5 max-w-3xl text-muted">
            {siteConfig.companyName} is a premium consultancy partner for teams
            that need strategic clarity and rapid technical execution across AI
            systems, software platforms, and automation products.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={50}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <div className="grid gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="panel-soft mx-auto w-full max-w-xs rounded-2xl p-3">
              <Image
                src={siteConfig.founderProfile.photoPath}
                alt={siteConfig.founderProfile.photoAlt}
                width={520}
                height={640}
                className="w-full rounded-xl object-cover"
                priority
              />
            </div>

            <div>
              <p className="section-kicker">Leadership Profile</p>
              <h2 className="mt-3 text-3xl font-semibold text-primary">
                {siteConfig.founderProfile.name}
              </h2>
              <p className="accent-text mt-1 text-sm font-medium">
                {siteConfig.founderProfile.role}
              </p>
              <p className="mt-4 max-w-3xl text-sm text-muted md:text-base">
                {siteConfig.founderProfile.summary}
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                <article className="panel-soft rounded-xl px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Experience</p>
                  <p className="mt-1 text-sm font-semibold text-primary">AI + Product Delivery</p>
                </article>
                <article className="panel-soft rounded-xl px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Focus</p>
                  <p className="mt-1 text-sm font-semibold text-primary">Automation & Systems</p>
                </article>
                <article className="panel-soft rounded-xl px-4 py-3">
                  <p className="text-xs uppercase tracking-[0.14em] text-muted">Delivery</p>
                  <p className="mt-1 text-sm font-semibold text-primary">Global & Remote-First</p>
                </article>
              </div>
            </div>
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={70}>
        <section className="grid gap-4 md:grid-cols-3">
          {missionPillars.map((pillar) => (
            <article key={pillar.title} className="section-card rounded-2xl p-5">
              <h2 className="text-xl font-semibold text-primary">{pillar.title}</h2>
              <p className="mt-3 text-sm text-muted">{pillar.detail}</p>
            </article>
          ))}
        </section>
      </ScrollReveal>

      <ScrollReveal delay={100}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <h2 className="text-3xl font-semibold text-primary">Consulting Methodology</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {methodology.map((item, index) => (
              <article key={item} className="panel-soft rounded-xl p-4">
                <p className="accent-text text-xs uppercase tracking-[0.14em]">Step {index + 1}</p>
                <p className="mt-2 text-sm text-primary">{item}</p>
              </article>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={130}>
        <section className="section-card rounded-3xl p-6 md:p-8">
          <h2 className="text-3xl font-semibold text-primary">Team Expertise</h2>
          <ul className="mt-5 grid gap-3 md:grid-cols-2">
            {expertise.map((item) => (
              <li key={item} className="panel-soft rounded-xl p-4 text-sm text-primary">
                {item}
              </li>
            ))}
          </ul>
        </section>
      </ScrollReveal>
    </div>
  );
}
