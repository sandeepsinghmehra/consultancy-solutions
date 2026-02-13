"use client";

import Link from "next/link";
import { BrandMark } from "@/components/brand-mark";
import { siteConfig } from "@/config/site";

const quickLinks = siteConfig.navigation;

export function SiteFooter() {
  return (
    <footer className="footer-divider mt-16 pt-8">
      <div className="grid gap-6 md:grid-cols-3 md:items-end">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <BrandMark className="h-9 w-12 rounded-lg" />
            <p className="text-sm font-semibold text-primary">{siteConfig.companyName}</p>
          </div>
          <p className="max-w-sm text-sm text-muted">
            Premium AI consultancy delivering software systems, automation
            workflows, and ready-to-deploy digital products.
          </p>
        </div>

        <div>
          <p className="mb-2 text-sm font-medium text-primary">Quick Links</p>
          <div className="flex flex-wrap gap-3 text-sm text-muted">
            {quickLinks.map((item) => (
              <Link key={item.href} href={item.href} className="accent-link">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="text-sm text-muted md:text-right">
          <p>Built with Next.js, TypeScript, and AI-ready architecture.</p>
          <p className="mt-1">
            Copyright {new Date().getFullYear()} {siteConfig.companyName}
          </p>
        </div>
      </div>
    </footer>
  );
}
