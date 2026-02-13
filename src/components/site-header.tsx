"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ThemeToggle } from "./theme-toggle";
import { BrandMark } from "./brand-mark";
import { siteConfig } from "@/config/site";

function isActive(pathname: string, href: string): boolean {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  function toggleMobileMenu() {
    setMobileOpen((prev) => !prev);
  }

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-3 lg:sticky lg:top-4 lg:z-30 lg:mb-8 lg:px-0 lg:pt-0">
      <div className="mx-auto w-full max-w-7xl">
        <div className="glass-nav nav-animated rounded-2xl px-3 py-3">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="group nav-item flex items-center gap-3 rounded-xl px-2 py-1 transition"
            >
              <BrandMark priority />
              <div className="leading-tight">
                <p className="brand-font text-sm font-semibold tracking-tight text-primary">
                  {siteConfig.companyName}
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-muted">
                  {siteConfig.companyDescriptor}
                </p>
              </div>
            </Link>

            <nav className="hidden items-center gap-1 lg:flex">
              {siteConfig.navigation.map((item) => {
                const active = isActive(pathname, item.href);

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`nav-link nav-item rounded-lg px-3 py-2 text-sm transition ${
                      active ? "nav-item-active" : ""
                    }`}
                    aria-current={active ? "page" : undefined}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <div className="hidden items-center gap-2 lg:flex">
                <ThemeToggle />
                <Link href="/contact" className="gradient-button px-3 py-2 text-sm">
                  Book Consultation
                </Link>
              </div>

              <button
                type="button"
                onClick={toggleMobileMenu}
                className="nav-item flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
                aria-label="Open navigation menu"
                aria-controls="mobile-nav-menu"
                aria-expanded={mobileOpen}
              >
                <span className="relative block h-4 w-5 text-primary">
                  <span
                    className={`absolute left-0 top-0 h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                      mobileOpen ? "translate-y-[7px] rotate-45" : ""
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[7px] h-0.5 w-5 rounded-full bg-current transition-opacity duration-200 ${
                      mobileOpen ? "opacity-0" : "opacity-100"
                    }`}
                  />
                  <span
                    className={`absolute left-0 top-[14px] h-0.5 w-5 rounded-full bg-current transition-transform duration-300 ${
                      mobileOpen ? "translate-y-[-7px] -rotate-45" : ""
                    }`}
                  />
                </span>
              </button>
            </div>
          </div>

            <div
              id="mobile-nav-menu"
              className={`overflow-hidden transition-all duration-300 lg:hidden ${
                mobileOpen ? "mt-3 max-h-[24rem] opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              <div className="panel-soft rounded-xl p-2">
                <nav className="grid grid-cols-2 gap-2">
                  {siteConfig.navigation.map((item) => {
                    const active = isActive(pathname, item.href);

                    return (
                      <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`nav-link nav-item rounded-lg px-3 py-2 text-center text-sm transition ${
                        active ? "nav-item-active" : ""
                      }`}
                      aria-current={active ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  );
                })}
              </nav>
              <div className="panel-soft mt-2 flex items-center justify-between rounded-lg px-3 py-2">
                <span className="text-xs uppercase tracking-[0.2em] text-muted">Theme</span>
                <ThemeToggle />
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
