import type { Metadata } from "next";
import { MarketplaceExplorer } from "@/components/marketplace/marketplace-explorer";
import { solutions } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Solutions Marketplace",
  description:
    "Explore premium AI consultancy solutions including static websites, dynamic apps, CMS systems, SaaS starter kits, and dashboards.",
  alternates: {
    canonical: "/marketplace",
  },
};

export default function MarketplacePage() {
  return (
    <div className="space-y-8">
      <section className="section-card rounded-3xl p-6 md:p-10">
        <p className="section-kicker">Consultancy Solutions Marketplace</p>
        <h1 className="page-heading mt-4 max-w-5xl text-4xl font-semibold text-primary md:text-5xl">
          Premium AI Solutions for Fast, Scalable Delivery
        </h1>
        <p className="mt-5 max-w-3xl text-muted">
          Browse productized solution offerings built for startups, agencies,
          and enterprise teams that need modern architecture, reliable delivery,
          and clear implementation pathways.
        </p>
      </section>

      <MarketplaceExplorer solutions={solutions} />
    </div>
  );
}
