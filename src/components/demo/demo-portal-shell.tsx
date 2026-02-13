"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import {
  Bell,
  ChevronRight,
  LogOut,
  Menu,
  PanelLeft,
  Search,
  Sparkles,
  UserCircle2,
  X,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { DemoGuidedTour } from "@/components/demo/demo-guided-tour";
import { BrandMark } from "@/components/brand-mark";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { demoNotifications, demoSidebarLinks } from "@/content/demo-data";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

type DemoPortalShellProps = {
  clientName: string;
  children: ReactNode;
};

function toBreadcrumbLabel(segment: string): string {
  if (segment === "demo") {
    return "Demo";
  }

  return segment
    .split("-")
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

export function DemoPortalShell({ clientName, children }: DemoPortalShellProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [quickPanelOpen, setQuickPanelOpen] = useState(false);
  const [notificationItems, setNotificationItems] = useState<{ id: string; message: string }[]>([]);
  const [expandedNavGroups, setExpandedNavGroups] = useState<Record<string, boolean>>(() => {
    return demoSidebarLinks.reduce<Record<string, boolean>>((acc, link) => {
      if (link.children?.length) {
        acc[link.label] = true;
      }

      return acc;
    }, {});
  });

  const breadcrumbSegments = useMemo(() => {
    const segments = pathname.split("/").filter(Boolean);
    return segments;
  }, [pathname]);

  useEffect(() => {
    let mounted = true;

    async function fetchNotifications() {
      const response = await fetch("/api/demo/mock/notifications", { cache: "no-store" });
      if (!response.ok) {
        return;
      }

      const data = (await response.json()) as {
        payload?: { id: string; message: string }[];
      };

      if (mounted && data.payload) {
        setNotificationItems(data.payload);
      }
    }

    fetchNotifications();

    return () => {
      mounted = false;
    };
  }, []);

  async function handleDemoLogout() {
    setIsLoggingOut(true);
    await fetch("/api/demo/logout", { method: "POST" });
    router.push("/demo/access");
    router.refresh();
    setIsLoggingOut(false);
  }

  function isPathActive(href: string): boolean {
    return href === "/demo" ? pathname === "/demo" : pathname.startsWith(href);
  }

  return (
    <div className="relative min-h-[calc(100vh-2rem)] lg:mt-2">
      <div className="grid gap-4 lg:grid-cols-[260px_minmax(0,1fr)]">
        <div
          className={cn(
            "fixed inset-0 z-40 bg-slate-950/52 backdrop-blur-sm transition-opacity lg:hidden",
            mobileMenuOpen ? "opacity-100" : "pointer-events-none opacity-0"
          )}
          onClick={() => setMobileMenuOpen(false)}
          aria-hidden="true"
        />

        <aside
          className={cn(
            "fixed inset-y-3 left-3 z-50 w-[260px] rounded-2xl panel-soft-strong p-4 shadow-[0_24px_60px_rgba(6,14,39,0.42)] backdrop-blur-sm transition-transform duration-300 lg:sticky lg:top-3 lg:block lg:h-[calc(100vh-1.5rem)] lg:translate-x-0",
            mobileMenuOpen ? "translate-x-0" : "-translate-x-[110%]"
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-start gap-3">
              <BrandMark className="h-10 w-14 rounded-xl" />
              <div>
                <p className="accent-text text-xs uppercase tracking-[0.24em]">Client Demo Portal</p>
                <p className="mt-1 text-sm font-semibold text-primary">{siteConfig.companyName}</p>
              </div>
            </div>
            <button
              type="button"
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-primary lg:hidden"
              onClick={() => setMobileMenuOpen(false)}
              aria-label="Close sidebar"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <Separator className="my-4 bg-white/10" />

          <nav className="space-y-1">
            {demoSidebarLinks.map((link) => {
              const hasChildren = Boolean(link.children?.length);
              const isLinkActive = link.href ? isPathActive(link.href) : false;
              const isChildActive = link.children?.some((child) => isPathActive(child.href)) ?? false;
              const isActive = isLinkActive || isChildActive;

              if (hasChildren) {
                const isExpanded = expandedNavGroups[link.label] ?? true;

                return (
                  <div key={link.label} className="space-y-1">
                    <button
                      type="button"
                      onClick={() =>
                        setExpandedNavGroups((current) => ({
                          ...current,
                          [link.label]: !isExpanded,
                        }))
                      }
                      className={cn(
                        "flex w-full cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition",
                        isActive
                          ? "border-[var(--accent-border)] bg-[var(--accent-bg)] text-primary"
                          : "border-transparent bg-transparent text-muted hover:border-[var(--surface-panel-border)] hover:bg-[var(--surface-panel-bg)] hover:text-primary"
                      )}
                      aria-expanded={isExpanded}
                      aria-controls={`sidebar-group-${link.label.replace(/\s+/g, "-").toLowerCase()}`}
                    >
                      <span>{link.label}</span>
                      <ChevronRight className={cn("h-4 w-4 opacity-70 transition", isExpanded ? "rotate-90" : "")} />
                    </button>

                    {isExpanded ? (
                      <div
                        id={`sidebar-group-${link.label.replace(/\s+/g, "-").toLowerCase()}`}
                        className="ml-2 space-y-1 border-l border-[var(--surface-panel-border)] pl-2"
                      >
                        {link.children?.map((child) => {
                          const isChildItemActive = isPathActive(child.href);

                          return (
                            <Link
                              key={child.href}
                              href={child.href}
                              onClick={() => setMobileMenuOpen(false)}
                              className={cn(
                                "flex cursor-pointer items-center justify-between rounded-lg border px-2.5 py-2 text-xs transition",
                                isChildItemActive
                                  ? "border-[var(--accent-border)] bg-[var(--accent-bg)] text-primary"
                                  : "border-transparent bg-transparent text-muted hover:border-[var(--surface-panel-border)] hover:bg-[var(--surface-panel-bg)] hover:text-primary"
                              )}
                            >
                              {child.label}
                            </Link>
                          );
                        })}
                      </div>
                    ) : null}
                  </div>
                );
              }

              if (!link.href) {
                return null;
              }

              return (
                <Link
                  key={link.label}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={cn(
                    "group flex cursor-pointer items-center justify-between rounded-xl border px-3 py-2.5 text-sm transition",
                    isActive
                      ? "border-[var(--accent-border)] bg-[var(--accent-bg)] text-primary"
                      : "border-transparent bg-transparent text-muted hover:border-[var(--surface-panel-border)] hover:bg-[var(--surface-panel-bg)] hover:text-primary"
                  )}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="h-4 w-4 opacity-60 transition group-hover:translate-x-0.5" />
                </Link>
              );
            })}
          </nav>

          <div className="panel-accent mt-5 rounded-xl p-3">
            <p className="accent-text text-xs uppercase tracking-[0.2em]">Access Scope</p>
            <p className="mt-1 text-sm text-muted">Read-only simulation. Production write actions are disabled.</p>
          </div>
        </aside>

        <div className="min-w-0">
          <header className="section-card mb-4 overflow-visible rounded-2xl p-3 shadow-[0_16px_42px_rgba(4,13,34,0.38)] sm:p-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-9 px-2.5 lg:hidden"
                  onClick={() => setMobileMenuOpen(true)}
                >
                  <Menu className="h-4 w-4" />
                </Button>
                <Badge className="chip-accent hidden items-center gap-1.5 sm:inline-flex">
                  <Sparkles className="h-3.5 w-3.5" />
                  Signed Deal Active
                </Badge>
                <p className="text-sm font-semibold text-primary">{clientName}</p>
              </div>

              <div className="hidden min-w-[260px] flex-1 md:block lg:max-w-md">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
                  <Input
                    aria-label="Search demo modules"
                    placeholder="Search modules, pages, or components..."
                    className="h-9 pl-9"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Dialog open={quickPanelOpen} onOpenChange={setQuickPanelOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" size="sm" className="h-9 px-2.5">
                      Quick Panel
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="left-auto right-0 top-0 h-screen max-w-md translate-x-0 translate-y-0 rounded-none border-l border-[var(--surface-panel-border)]">
                    <DialogHeader>
                      <DialogTitle>Demo Drawer Panel</DialogTitle>
                      <DialogDescription>
                        Read-only shortcuts, onboarding pointers, and locked upgrade actions.
                      </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-3">
                      <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                        <p className="text-xs uppercase tracking-[0.18em] text-muted">Shortcuts</p>
                        <div className="mt-2 grid gap-2">
                          {["Open Solutions Preview", "Review CMS Workflow", "Inspect Admin Controls"].map((item) => (
                            <button
                              type="button"
                              key={item}
                              className="rounded-lg border border-white/10 bg-white/5 px-3 py-2 text-left text-sm text-primary"
                            >
                              {item}
                            </button>
                          ))}
                        </div>
                      </div>
                      <div className="rounded-xl border border-cyan-300/25 bg-cyan-500/10 p-3">
                        <p className="text-sm font-medium text-cyan-700 dark:text-cyan-100">Unlock Full System</p>
                        <p className="mt-1 text-sm text-cyan-800/90 dark:text-cyan-50/90">
                          Upgrade to enable live API credentials, deployment pipeline access, and editable operations.
                        </p>
                      </div>
                    </div>
                  </DialogContent>
                </Dialog>
                <ThemeToggle />
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-9 px-2.5">
                      <Bell className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {(notificationItems.length > 0 ? notificationItems : demoNotifications.map((note) => ({ id: note, message: note }))).map((note) => (
                      <DropdownMenuItem key={note.id} className="items-start py-2 text-sm text-muted">
                        {note.message}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="h-9 gap-2 px-2.5">
                      <Avatar className="h-6 w-6">
                        <AvatarFallback>{clientName.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <span className="hidden sm:inline">Profile</span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel className="text-xs uppercase tracking-[0.2em] text-muted">
                      Demo Session
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>
                      <UserCircle2 className="mr-2 h-4 w-4" />
                      Client Read-Only Role
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <PanelLeft className="mr-2 h-4 w-4" />
                      Workspace: Pilot Tenant
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleDemoLogout} disabled={isLoggingOut}>
                      <LogOut className="mr-2 h-4 w-4" />
                      {isLoggingOut ? "Exiting..." : "Exit Demo"}
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>

            <Separator className="my-3 bg-white/10" />

            <Breadcrumb>
              <BreadcrumbList>
                {breadcrumbSegments.map((segment, index) => {
                  const isLast = index === breadcrumbSegments.length - 1;
                  const href = `/${breadcrumbSegments.slice(0, index + 1).join("/")}`;

                  return (
                    <BreadcrumbItem key={href}>
                      {isLast ? (
                        <BreadcrumbPage>{toBreadcrumbLabel(segment)}</BreadcrumbPage>
                      ) : (
                        <Link href={href} className="text-sm text-muted transition hover:text-primary">
                          {toBreadcrumbLabel(segment)}
                        </Link>
                      )}
                      {!isLast ? <BreadcrumbSeparator /> : null}
                    </BreadcrumbItem>
                  );
                })}
              </BreadcrumbList>
            </Breadcrumb>
          </header>

          <div className="space-y-4">
            <DemoGuidedTour key={pathname} />
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
