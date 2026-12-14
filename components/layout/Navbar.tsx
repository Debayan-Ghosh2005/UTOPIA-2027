"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { MOTION_TOKENS, useBeatClock } from "@/lib/motion";
import { cn } from "@/lib/utils";

const DARK_SURFACE_NAV = true;

function EqualizerIndicator({
  enabled,
  isSam,
  lightSurface,
}: {
  enabled: boolean;
  isSam: boolean;
  lightSurface?: boolean;
}) {
  return (
    <span aria-hidden="true" className="inline-flex h-3.5 items-end gap-[2.5px]">
      {[0.45, 0.9, 0.6, 0.8].map((h, i) => (
        <span
          key={i}
          className={cn(
            "w-[2px] rounded-full transition-all duration-300",
            enabled
              ? cn("eq-bar bg-highlight", isSam && "bg-accent")
              : lightSurface
                ? "h-[3px] bg-[#141414]/45"
                : "h-[3px] bg-[#F5F4F0]/55"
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

  const useLightTopBar = !DARK_SURFACE_NAV;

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
      className={cn(
        "fixed inset-x-0 top-0 z-[90] transition-shadow duration-300 backdrop-blur-xl",
        scrolled
          ? "bg-[#141010]/95 shadow-[0_12px_36px_rgba(0,0,0,0.65)]"
          : "bg-[#141010]/90 shadow-[0_6px_24px_rgba(0,0,0,0.35)]"
      )}
      style={{
        backgroundColor: scrolled ? "rgba(18, 14, 13, 0.96)" : "rgba(18, 14, 13, 0.9)",
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-2 px-3 sm:px-8 lg:h-[var(--nav-height)] lg:gap-3 lg:px-10">
        {/* Official Approved UTOPIA 2K27 Emblem & Wordmark */}
        <TransitionLink
          href="/"
          className="group flex min-w-0 shrink-0 items-center py-1 transition-opacity duration-200 hover:opacity-90"
        >
          <Logo
            variant="wordmark"
            surface="ink"
            className="min-w-0"
          />
        </TransitionLink>

        {/* Desktop Inline Navigation — always visible on every scroll position */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-0.5 lg:flex">
          {SITE_CONFIG.navItems.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <TransitionLink
                key={item.href}
                href={item.href}
                className={cn(
                  "relative rounded-full px-3 py-1.5 text-[13px] font-medium tracking-wide transition-colors duration-fast xl:px-3.5",
                  isActive
                    ? "text-[#161110]"
                    : "text-[#FAF1E8]/85 hover:text-[#FAF1E8]"
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={MOTION_TOKENS.springs.spring}
                    className="absolute inset-0 z-0 rounded-full bg-[#FAF1E8]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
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
              "inline-flex h-8 items-center gap-1.5 rounded-full border px-2.5 text-[11px] font-medium transition-all sm:h-9 sm:gap-2 sm:px-3.5",
              soundEnabled
                ? "border-highlight/60 bg-[#0B0B0C]/90 text-highlight"
                : "border-[#FAF1E8]/22 bg-[#FAF1E8]/10 text-[#FAF1E8]/90 hover:border-[#FAF1E8]/55"
            )}
          >
            <EqualizerIndicator
              enabled={soundEnabled}
              isSam={beatSnapshot.isSam}
              lightSurface={useLightTopBar && !soundEnabled}
            />
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.16em] sm:inline">
              {soundEnabled ? "On" : "Sound"}
            </span>
          </button>

          <TransitionLink
            href={SPONSORS_PATH}
            data-cursor="magnetic"
            className="inline-flex h-8 items-center gap-1 rounded-full bg-accent px-3 text-[11px] font-semibold text-[#FAF1E8] shadow-sm transition-all duration-fast hover:bg-highlight hover:text-[#161110] active:scale-95 max-[359px]:px-2.5 sm:h-10 sm:gap-1.5 sm:px-5 sm:text-xs"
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
          const isActive =
            item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

          return (
            <TransitionLink
              key={item.href}
              href={item.href}
              data-active={isActive ? "true" : undefined}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 text-xs font-medium tracking-wide transition-colors",
                isActive
                  ? "bg-accent text-[#FAF1E8]"
                  : "bg-[#FAF1E8]/[0.06] text-[#FAF1E8]/85 hover:bg-[#FAF1E8]/15 hover:text-[#FAF1E8]"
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
