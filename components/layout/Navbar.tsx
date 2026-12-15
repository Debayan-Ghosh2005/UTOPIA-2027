"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useBeatClock } from "@/lib/motion";
import { cn } from "@/lib/utils";
import styles from "./Navbar.module.css";

function EqualizerIndicator({ enabled, isSam }: { enabled: boolean; isSam: boolean }) {
  return (
    <span aria-hidden="true" className="inline-flex h-3.5 items-end gap-[2.5px]">
      {[0.45, 0.9, 0.6, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2px] rounded-full transition-all duration-300",
            enabled ? cn("eq-bar bg-current", isSam && "opacity-70") : "h-[3px] bg-current"
          )}
          style={
            enabled
              ? {
                  height: `${Math.round(h * 12)}px`,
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

  const isCurrent = (href: string) => pathname === href || (href !== "/" && pathname.startsWith(`${href}/`));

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
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-8 lg:h-[var(--nav-height)] lg:gap-3 lg:px-10">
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

        {/* Desktop Inline Navigation — always visible on every scroll position */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {SITE_CONFIG.navItems.map((item) => {
            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                aria-current={isCurrent(item.href) ? "page" : undefined}
                className={cn(
                  "rounded-full px-2 py-1.5 text-[13px] font-semibold xl:px-3.5",
                  styles.navLink
                )}
              >
                {item.label}
              </TransitionLink>
            );
          })}
        </nav>

        {/* Right Action Cluster (Sound + Persistent Sponsor CTA, ZERO hamburger button) */}
        <div className="flex shrink-0 items-center gap-2 max-[359px]:gap-1.5">
          <button
            type="button"
            onClick={() => void toggleSound()}
            aria-pressed={soundEnabled}
            aria-label={
              soundEnabled ? "Sound On, click to mute audio" : "Sound Off, click to enable audio"
            }
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium sm:h-9 sm:gap-2 sm:px-3.5",
              styles.sound
            )}
          >
            <EqualizerIndicator
              enabled={soundEnabled}
              isSam={beatSnapshot.isSam}
            />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] sm:inline">
              {soundEnabled ? "On" : "Sound"}
            </span>
          </button>

          <TransitionLink
            href={SPONSORS_PATH}
            data-cursor="magnetic"
            className={cn("inline-flex h-8 items-center gap-1 rounded-full px-3 text-[11px] font-semibold shadow-sm max-[359px]:px-2.5 sm:h-10 sm:gap-1.5 sm:px-5 sm:text-xs", styles.sponsor)}
          >
            <span className="hidden sm:inline">Become a Sponsor</span>
            <span className="sm:hidden">Sponsor</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>

      {/* Mobile & Tablet Direct Link Strip — always visible with zero hamburger menu */}
      <nav
        ref={mobileNavRef}
        aria-label="Mobile Navigation"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto px-3 pb-2 pt-0.5 lg:hidden"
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
                "shrink-0 rounded-full px-3 py-1 text-xs font-semibold",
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
