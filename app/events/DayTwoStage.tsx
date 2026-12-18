"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ArrowLeft, Calendar, MapPin, Radio } from "lucide-react";
import { EventsViewMode } from "./DayOneStage";
import { EventItem } from "@/data/events";
import { useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const STAGE_ARTWORK: Record<string, string> = {
  "ev-live-1": "/images/art/artist-day1-silhouette.jpg",
  "ev-live-2": "/images/art/music-alaap.jpg",
  "ev-live-3": "/images/art/artist-day2-silhouette.jpg",
};

const STAGE_TAGS: Record<
  string,
  { code: string; frequency: string; slot: string; glow: string }
> = {
  "ev-live-1": {
    code: "01",
    frequency: "98.4 MHz",
    slot: "HEADLINER · GUEST ARTIST",
    glow: "rgba(230, 59, 34, 0.34)",
  },
  "ev-live-2": {
    code: "02",
    frequency: "104.2 MHz",
    slot: "LIVE BAND · AMPLIFIED SET",
    glow: "rgba(245, 184, 65, 0.34)",
  },
  "ev-live-3": {
    code: "03",
    frequency: "128 BPM",
    slot: "MIDNIGHT CONSOLE · DJ NIGHT",
    glow: "rgba(255, 107, 53, 0.34)",
  },
};

const EQ_HEIGHTS = [0.42, 0.85, 0.62, 0.96, 0.54, 0.78, 0.48, 0.9, 0.66];

export function DayTwoStage({
  events,
  onSwitchView,
}: {
  events: EventItem[];
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const beat = useBeatClock("beat");
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeIdx, setActiveIdx] = useState(0);

  const safeEvents = useMemo(() => events.slice(0, 3), [events]);

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".live-hero-reveal", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".live-pillar-card", {
        y: 34,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);
    return () => ctx.revert();
  }, [isDesktopPointer, prefersReducedMotion]);

  if (safeEvents.length === 0) return null;

  const getVisualSrc = (ev: EventItem) => STAGE_ARTWORK[ev.id] ?? ev.image;
  const getStageMeta = (ev: EventItem, idx: number) =>
    STAGE_TAGS[ev.id] ?? {
      code: `0${idx + 1}`,
      frequency: "LIVE FEED",
      slot: ev.subtitle,
      glow: "rgba(217, 56, 30, 0.28)",
    };

  const activeGlow =
    getStageMeta(safeEvents[activeIdx] ?? safeEvents[0], activeIdx).glow;

  const handleCardSpotlight = (e: ReactPointerEvent<HTMLElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    const y = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
    e.currentTarget.style.setProperty("--mx", `${x}%`);
    e.currentTarget.style.setProperty("--my", `${y}%`);
  };

  return (
    <div
      ref={rootRef}
      className="relative overflow-x-clip bg-bg text-ink"
    >
      {/* Matching Honeycomb Page Warm Halos & Concentric Acoustic Rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[660px] w-[660px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px] transition-colors duration-700"
          style={{ background: `radial-gradient(circle, ${activeGlow}, transparent 70%)` }}
        />
        <div
          className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-75 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[760px] lg:w-[760px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[550px] lg:w-[550px]" />
      </div>

      {/* Top Category Navigation Bar */}
      <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-20 sm:px-8 sm:pt-24">
        <button
          type="button"
          onClick={() => onSwitchView("choose")}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-surface px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18110f] shadow-[3px_3px_0_#18110f] transition-colors hover:bg-[#18110f] hover:text-[#fcf6ea]"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          All Categories
        </button>

        <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
          <button
            type="button"
            onClick={() => onSwitchView("day-1")}
            className="rounded-full border border-[#18110f]/25 bg-surface px-3.5 py-1 font-medium text-[#18110f] transition-colors hover:border-[#18110f] hover:bg-[#18110f] hover:text-[#fcf6ea]"
          >
            On-Stage Events
          </button>
          <span className="rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1 font-bold text-[#fcf6ea] shadow-[2px_2px_0_#18110f]">
            Live Performances
          </span>
          <button
            type="button"
            onClick={() => onSwitchView("offstage")}
            className="rounded-full border border-[#18110f]/25 bg-surface px-3.5 py-1 font-medium text-[#18110f] transition-colors hover:border-[#18110f] hover:bg-[#18110f] hover:text-[#fcf6ea]"
          >
            Off-Stage Events
          </button>
        </div>
      </div>

      {/* EXPANDING STAGE CURTAIN TRIPTYCH */}
      <section
        aria-label="Three Major Live Performances Stage Triptych"
        className="relative z-10 mx-auto max-w-[1440px] px-4 pb-16 pt-8 sm:px-8 sm:pb-20 sm:pt-10"
      >
        <div className="mb-8 flex flex-col items-center justify-between gap-6 border-b border-ink/15 pb-8 text-center lg:flex-row lg:items-end lg:text-left">
          <div className="flex flex-col items-center space-y-3 lg:items-start">
            <div className="live-hero-reveal inline-flex items-center gap-2.5 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fcf6ea] shadow-[3px_3px_0_#18110f]">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full transition-transform duration-150",
                  beat.isAccent ? "scale-125 bg-[#fcf6ea]" : "scale-100 bg-[#18110f]"
                )}
              />
              <span>Main Stage Lineup · Echoes of Euphoria</span>
            </div>
            <h1 className="live-hero-reveal font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Three Major Live Performances
            </h1>
          </div>

          <div className="live-hero-reveal flex flex-col items-center gap-3 text-center lg:items-end lg:text-right">
            <p className="max-w-md text-sm font-medium leading-relaxed text-ink/75">
              Three flagship nocturnal sets transforming the MCKVIE courtyard—headliner
              identities stay under wraps until the official curtain lift.
            </p>
            <div className="flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface px-3.5 py-1.5" aria-hidden="true">
              {EQ_HEIGHTS.map((ratio, i) => {
                const boost = beat.isAccent && i % 2 === 0 ? 1 : ratio;
                return (
                  <span
                    key={`eq-${i}`}
                    className="w-1 rounded-full bg-gradient-to-t from-[#d9381e] to-[#f5a832] transition-all duration-200"
                    style={{
                      height: `${Math.round(8 + boost * 16)}px`,
                      opacity: 0.75 + boost * 0.25,
                    }}
                  />
                );
              })}
              <span className="ml-2 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-ink/75">
                Soundcheck Active
              </span>
            </div>
          </div>
        </div>

        {/* Interactive Stage Columns (Matching Honeycomb Espresso-Photo + Crimson-Gold Palette) */}
        <div className="flex flex-col gap-5 lg:h-[560px] lg:flex-row">
          {safeEvents.map((ev, idx) => {
            const isActive = idx === activeIdx;
            const meta = getStageMeta(ev, idx);

            return (
              <article
                key={ev.id}
                onMouseEnter={() => {
                  if (isDesktopPointer) setActiveIdx(idx);
                }}
                onClick={() => setActiveIdx(idx)}
                onPointerMove={handleCardSpotlight}
                data-cursor="view"
                className={cn(
                  "live-pillar-card group relative flex cursor-pointer flex-col justify-between overflow-hidden rounded-3xl transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isActive
                    ? "min-h-[340px] border-2 border-[#f5b841] bg-[#1b1514] shadow-[0_28px_55px_rgba(217,56,30,0.34)] lg:min-h-0 lg:flex-[2.25]"
                    : "min-h-[160px] border-2 border-[#4a231c] bg-[#1b1514] shadow-[0_16px_28px_rgba(24,17,15,0.22)] hover:-translate-y-0.5 hover:border-[#d9381e] lg:min-h-0 lg:flex-[0.95]"
                )}
              >
                {/* Background Artwork with Honeycomb Dark Scrim */}
                <div className="absolute inset-0">
                  <Image
                    src={getVisualSrc(ev)}
                    alt={ev.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 55vw"
                    className={cn(
                      "object-cover transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      isActive
                        ? "scale-105 opacity-95 brightness-95"
                        : "scale-100 opacity-55 brightness-90 group-hover:scale-[1.03] group-hover:opacity-75"
                    )}
                  />

                  {/* Active Stage Beam & Espresso Contrast Floor Fade */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      "pointer-events-none absolute inset-0 transition-opacity duration-500",
                      isActive ? "opacity-100" : "opacity-0"
                    )}
                    style={{
                      background:
                        "radial-gradient(circle at var(--mx, 50%) var(--my, 20%), rgba(245,184,65,0.26), transparent 55%), linear-gradient(180deg, rgba(27,21,20,0.24) 0%, rgba(24,16,14,0.48) 54%, rgba(14,11,13,0.92) 100%)",
                    }}
                  />

                  {/* Collapsed Dark Honeycomb-Matched Scrim */}
                  {!isActive && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(180deg, rgba(24, 16, 14, 0.36) 0%, rgba(14, 11, 13, 0.78) 100%)",
                      }}
                    />
                  )}
                </div>

                {/* Subtle Spinning Acoustic Ring Behind Active Header */}
                  {isActive && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full border border-[#f5b841]/30 opacity-55"
                  >
                    <div
                      className={cn(
                        "flex h-full w-full items-center justify-center rounded-full border border-dashed border-[#fcf6ea]/25",
                        isDesktopPointer && !prefersReducedMotion && "animate-[spin_18s_linear_infinite]"
                      )}
                    >
                      <div className="h-24 w-24 rounded-full border border-[#d9381e]/55" />
                    </div>
                  </div>
                )}

                {/* Top Header Strip */}
                <div className="relative z-10 flex items-center justify-between gap-3 p-5 sm:p-6">
                  <span
                    className={cn(
                      "inline-flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] backdrop-blur-md",
                      isActive
                        ? "border-[#f5b841]/70 bg-[#1b1514]/80 text-[#f5b841]"
                        : "border-[#fcf6ea]/25 bg-[#1b1514]/75 text-[#f5b841]"
                    )}
                  >
                    <Radio className="h-3 w-3 text-[#d9381e]" aria-hidden="true" />
                    {meta.code} · {meta.frequency}
                  </span>

                  <span className="rounded-full border border-[#fcf6ea]/25 bg-[#1b1514]/75 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea] backdrop-blur-md">
                    {ev.isTBA ? "Identity Locked" : ev.teamSize}
                  </span>
                </div>

                {/* Bottom Content Block */}
                <div className="relative z-10 p-5 sm:p-7">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5b841]">
                    {meta.slot}
                  </p>
                  <h2
                    className={cn(
                      "mt-1.5 font-display font-extrabold uppercase tracking-tight text-[#fcf6ea] drop-shadow-[0_3px_18px_rgba(0,0,0,0.85)] transition-all duration-500",
                      isActive ? "text-3xl sm:text-4xl lg:text-5xl" : "text-xl sm:text-2xl"
                    )}
                  >
                    {ev.title}
                  </h2>

                  {isActive ? (
                    <motion.div
                      initial={!isDesktopPointer || prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        !isDesktopPointer || prefersReducedMotion
                          ? { duration: 0 }
                          : { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
                      }
                      className="mt-4"
                    >
                      <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fcf6ea]/90">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />
                          {ev.dateLabel}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#d9381e]" aria-hidden="true" />
                          MCKVIE Main Ground
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <p className="mt-2 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#fcf6ea]/70">
                      {isDesktopPointer ? "Hover or Click to Expand" : "Tap to Expand"}
                    </p>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
