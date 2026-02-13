import type { Metadata } from "next";
import Link from "next/link";
import { insightPosts } from "@/content/insights";
import { ScrollReveal } from "@/components/scroll-reveal";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Explore AI consultancy insights on strategy, engineering, automation, and modern digital product delivery.",
  alternates: {
    canonical: "/insights",
  },
};

export default function InsightsPage() {
  return (
    <div className="space-y-10">
      <ScrollReveal>
        <section className="section-card rounded-3xl p-6 md:p-10">
          <p className="section-kicker">Blog / Insights CMS</p>
          <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
            Strategic and Technical Insights From Our AI Delivery Team
          </h1>
          <p className="mt-5 max-w-3xl text-muted">
            CMS-ready insights structure for publishing thought leadership,
            implementation guidance, and product strategy frameworks.
          </p>
        </section>
      </ScrollReveal>

      <ScrollReveal delay={40}>
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {insightPosts.map((post) => (
            <article key={post.slug} className="section-card rounded-2xl p-5">
              <p className="accent-text text-xs uppercase tracking-[0.14em]">{post.category}</p>
              <h2 className="mt-2 text-xl font-semibold text-primary">{post.title}</h2>
              <p className="mt-3 text-sm text-muted">{post.excerpt}</p>
              <p className="mt-4 text-xs text-muted">
                {new Date(post.publishedAt).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}{" "}
                · {post.readTime}
              </p>
              <Link href={`/insights/${post.slug}`} className="accent-link mt-5 inline-block text-sm font-semibold">
                Read Insight
              </Link>
            </article>
          ))}
        </section>
      </ScrollReveal>
    </div>
  );
}
