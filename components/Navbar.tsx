"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { useMotionSystem } from "@/components/MotionSystem";
import { TransitionLink } from "@/components/ui";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useBeatClock } from "@/lib/motion";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

function EqualizerIndicator({ enabled, isSam }: { enabled: boolean; isSam: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-4 items-end gap-[3px]">
      {[0.45, 0.9, 0.6, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2.5px] rounded-full transition-all duration-300",
            enabled ? cn("eq-bar bg-current", isSam && "opacity-70") : "h-[4px] bg-current"
          )}
          style={
            enabled
              ? {
                  height: `${Math.round(h * 14)}px`,
                  animationDelay: `${i * 0.14}s`,
                }
              : undefined
          }
        />
      ))}
    </span>
  );
}

export function Navbar() {
  const pathname = usePathname();
  const { soundEnabled, toggleSound } = useMotionSystem();
  const beatSnapshot = useBeatClock("accent");
  const [scrolled, setScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLElement>(null);

  const isCurrent = (href: string) =>
    pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

  useEffect(() => {
    const navEl = mobileNavRef.current;
    if (!navEl) return;
    const active = navEl.querySelector<HTMLElement>('[data-active="true"]');
    if (active) {
      active.scrollIntoView({ behavior: "auto", inline: "center", block: "nearest" });
    }
  }, [pathname]);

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
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-6 lg:h-[var(--nav-height)] lg:gap-4 lg:px-8 xl:px-10">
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

        {/* Desktop Inline Navigation — scaled to fill center bar span */}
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

        {/* Right Action Cluster (Sound + Persistent Sponsor CTA, ZERO hamburger button) */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={() => void toggleSound()}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
            }
            className={cn(
              "inline-flex h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold sm:h-10 sm:px-4",
              styles.sound
            )}
          >
            <EqualizerIndicator
              enabled={soundEnabled}
              isSam={beatSnapshot.isSam}
            />
            <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] sm:inline">
              {soundEnabled ? "On" : "Sound"}
            </span>
          </button>

          <TransitionLink
            href={SPONSORS_PATH}
            data-cursor="magnetic"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-4 text-xs font-bold shadow-sm max-[359px]:px-3 sm:h-11 sm:px-6 sm:text-sm",
              styles.sponsor
            )}
          >
            <span className="hidden sm:inline">Become a Sponsor</span>
            <span className="sm:hidden">Sponsor</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>

      {/* Mobile & Tablet Direct Link Strip — always visible with zero hamburger menu */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile Navigation"
        className="no-scrollbar flex items-center gap-2 overflow-x-auto px-4 pb-2.5 pt-0.5 lg:hidden"
      >
        {SITE_CONFIG.navItems.map((item) => {
          const isActive = isCurrent(item.href);

          return (
            <TransitionLink
              key={item.href}
              href={item.href}
              data-active={isActive ? "true" : undefined}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "shrink-0 rounded-full px-3.5 py-1.5 text-[13px] font-semibold sm:text-sm",
                styles.navLink
              )}
            >
              {item.label}
            </TransitionLink>
          );
        })}
      </nav>
    </header>
  );
}
