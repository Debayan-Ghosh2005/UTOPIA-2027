"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { TransitionLink } from "@/components/ui";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn("fixed inset-x-0 top-0 z-[90]", styles.glass)}
      data-scrolled={scrolled}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 lg:h-[var(--nav-height)] lg:gap-4 lg:px-8 xl:px-10">
        {/* Official Approved UTOPIA 2K27 Emblem & Wordmark */}
        <TransitionLink
          href="/"
          className={cn("group flex min-w-0 shrink-0 items-center rounded-md py-1", styles.brand)}
        >
          <Logo
            variant="wordmark"
            surface="paper"
            className="min-w-0"
          />
        </TransitionLink>

        {/* Desktop Inline Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden flex-1 items-center justify-center gap-1 lg:flex xl:gap-2"
        >
          {SITE_CONFIG.navItems.map((item) => {
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap rounded-full px-3 py-2 text-sm font-semibold tracking-wide xl:px-4 xl:text-[15px]",
                  styles.navLink
                )}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Right Action Cluster: Sponsor CTA + Mobile Hamburger */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <TransitionLink
            href={SPONSORS_PATH}
            data-cursor="magnetic"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-xs font-bold shadow-sm sm:h-11 sm:px-6 sm:text-sm",
              styles.sponsor
            )}
          >
            <span className="hidden sm:inline">Become a Sponsor</span>
            <span className="sm:hidden">Sponsor</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "inline-flex h-9 w-9 items-center justify-center rounded-full border lg:hidden",
              styles.menuBtn
            )}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Snappy Static Mobile / Tablet Hamburger Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className={cn(
            "border-t px-4 pb-5 pt-3 lg:hidden",
            styles.mobileDrawer
          )}
        >
          <nav aria-label="Mobile Navigation" className="grid gap-1.5 sm:grid-cols-2">
            {SITE_CONFIG.navItems.map((item) => {
              const isActive = isCurrent(item.href);

              return (
                <TransitionLink
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold",
                    styles.navLink
                  )}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="h-4 w-4 opacity-60" aria-hidden="true" />
                </TransitionLink>
              );
            })}
          </nav>

          <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-[rgb(47_30_23/0.12)] pt-3">
            <TransitionLink
              href={SPONSORS_PATH}
              onClick={() => setMobileOpen(false)}
              className={cn(
                "inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em]",
                styles.sponsor
              )}
            >
              Become a Sponsor
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>
      )}
    </header>
  );
}
