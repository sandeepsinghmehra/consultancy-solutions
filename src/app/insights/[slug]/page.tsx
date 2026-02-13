import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { insightPosts } from "@/content/insights";

type InsightDetailProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return insightPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: InsightDetailProps): Promise<Metadata> {
  const { slug } = await params;
  const post = insightPosts.find((item) => item.slug === slug);
  if (!post) {
    return {
      title: "Insight Not Found",
    };
  }

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/insights/${post.slug}`,
    },
  };
}

export default async function InsightDetailPage({ params }: InsightDetailProps) {
  const { slug } = await params;
  const post = insightPosts.find((item) => item.slug === slug);
  if (!post) {
    notFound();
  }

  return (
    <article className="section-card rounded-3xl p-6 md:p-10">
      <p className="section-kicker">{post.category}</p>
      <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
        {post.title}
      </h1>
      <p className="mt-4 text-sm text-muted">
        {new Date(post.publishedAt).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })}{" "}
        · {post.readTime}
      </p>
      <div className="mt-7 space-y-4 text-base text-primary">
        {post.content.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </article>
  );
}
