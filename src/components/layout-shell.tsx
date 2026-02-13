"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

type LayoutShellProps = {
  children: ReactNode;
};

export function LayoutShell({ children }: LayoutShellProps) {
  const pathname = usePathname();
  const isDemoRoute = pathname.startsWith("/demo");
  const isPreviewRoute = pathname.startsWith("/preview");
  const isStandaloneRoute = isDemoRoute || isPreviewRoute;
  const shellClassName = isPreviewRoute
    ? "relative min-h-screen w-full px-4 pb-6 md:px-8"
    : "relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 pb-10 md:px-8";

  return (
    <div className={shellClassName}>
      {!isStandaloneRoute && <SiteHeader />}
      <main
        id="main-content"
        className={isStandaloneRoute ? "flex-1 pb-4 pt-3" : "flex-1 pb-4 pt-24 sm:pt-28 lg:pt-0"}
      >
        {children}
      </main>
      {!isStandaloneRoute && <SiteFooter />}
    </div>
  );
}
