"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, PanInfo } from "framer-motion";
import gsap from "gsap";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Palette,
  Sparkles,
  Utensils,
} from "lucide-react";
import { EventsViewMode } from "./DayOneStage";
import { TransitionLink } from "@/components/ui";
import { EventItem } from "@/data/events";
import { useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn, getExternalLinkProps } from "@/lib/utils";

const ARENA_META: Record<
  string,
  {
    tag: string;
    code: string;
    medium: string;
    vibe: string;
    glow: string;
    icon: "cook" | "cosplay" | "art";
  }
> = {
  "ev-off-1": {
    tag: "CULINARY CRAFT",
    code: "01",
    medium: "Zero-Flame Plating & Cold Gastronomy",
    vibe: "Flavor balance, plating geometry, and inventive pairings under the clock.",
    glow: "rgba(230, 59, 34, 0.3)",
    icon: "cook",
  },
  "ev-off-2": {
    tag: "CHARACTER & COSTUME",
    code: "02",
    medium: "Armor Craft, Styling & Persona Walk",
    vibe: "Screen-accurate silhouette, prop detailing, and commanding in-character presence.",
    glow: "rgba(245, 184, 65, 0.34)",
    icon: "cosplay",
  },
  "ev-off-3": {
    tag: "UPCYCLED INSTALLATION",
    code: "03",
    medium: "Discarded Material Sculpture & Mixed Media",
    vibe: "Transforming raw scrap into bold structural storytelling before the jury.",
    glow: "rgba(255, 107, 53, 0.3)",
    icon: "art",
  },
};

const MARQUEE_STRIP = [
  "RAW AND RELISH",
  "NON-FIRE COOKING",
  "FANDOM FORGE",
  "COSPLAY",
  "SCRAP CULTURE",
  "ART FROM WASTE",
  "OFF-STAGE ARENAS",
];

function ArenaIcon({ kind }: { kind: "cook" | "cosplay" | "art" }) {
  if (kind === "cook") return <Utensils className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />;
  if (kind === "cosplay") return <Sparkles className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />;
  return <Palette className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />;
}

export function OffstageStage({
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
  const [frontTilt, setFrontTilt] = useState({ rx: 0, ry: 0 });

  const arenas = useMemo(() => events.slice(0, 3), [events]);
  const activeEvent = arenas[activeIdx] ?? arenas[0];

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !rootRef.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".offstage-stagger", {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
    }, rootRef);
    return () => ctx.revert();
  }, [isDesktopPointer, prefersReducedMotion]);

  if (!activeEvent) return null;

  const getMeta = (ev: EventItem, idx: number) =>
    ARENA_META[ev.id] ?? {
      tag: ev.category.toUpperCase(),
      code: `0${idx + 1}`,
      medium: ev.subtitle,
      vibe: ev.tagline,
      glow: "rgba(235, 94, 40, 0.28)",
      icon: "art" as const,
    };

  const activeMeta = getMeta(activeEvent, activeIdx);

  const cycleNext = () => setActiveIdx((prev) => (prev + 1) % arenas.length);
  const cyclePrev = () => setActiveIdx((prev) => (prev - 1 + arenas.length) % arenas.length);

  const handleFrontMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    const gx = Math.round(((e.clientX - rect.left) / Math.max(1, rect.width)) * 100);
    const gy = Math.round(((e.clientY - rect.top) / Math.max(1, rect.height)) * 100);
    e.currentTarget.style.setProperty("--gx", `${gx}%`);
    e.currentTarget.style.setProperty("--gy", `${gy}%`);
    setFrontTilt({ rx: -ny * 11, ry: nx * 13 });
  };

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      cycleNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      cyclePrev();
    }
  };

  const isExternal = activeEvent.registrationUrl.startsWith("http");

  return (
    <div ref={rootRef} className="relative overflow-x-clip bg-bg text-ink">
      {/* Matching Honeycomb Ambient Halos & Concentric Rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/2 h-[680px] w-[680px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px] transition-colors duration-700"
          style={{ background: `radial-gradient(circle, ${activeMeta.glow}, transparent 70%)` }}
        />
        <div
          className="absolute -left-24 top-1/4 h-[420px] w-[420px] rounded-full opacity-75 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[420px] w-[420px] rounded-full opacity-80 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
        />
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[780px] lg:w-[780px]" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[560px] lg:w-[560px]" />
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
          <button
            type="button"
            onClick={() => onSwitchView("day-2")}
            className="rounded-full border border-[#18110f]/25 bg-surface px-3.5 py-1 font-medium text-[#18110f] transition-colors hover:border-[#18110f] hover:bg-[#18110f] hover:text-[#fcf6ea]"
          >
            Live Performances
          </button>
          <span className="rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1 font-bold text-[#fcf6ea] shadow-[2px_2px_0_#18110f]">
            Off-Stage Events
          </span>
        </div>
      </div>

      {/* INTERACTIVE 3D FANNED PLAYCARD STAGE + EDITORIAL SPLIT CONSOLE */}
      <section
        aria-label="Off-Stage Creative Exhibition Deck"
        className="relative z-10 mx-auto max-w-[1440px] px-4 pb-14 pt-8 sm:px-8 sm:pb-16 sm:pt-10"
      >
        {/* Top Page Title & Arena Selector Strip */}
        <div className="offstage-stagger mb-10 flex flex-col items-center justify-between gap-6 border-b border-ink/15 pb-8 text-center lg:flex-row lg:items-end lg:text-left">
          <div className="flex flex-col items-center space-y-3 lg:items-start">
            <div className="inline-flex items-center gap-2.5 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#fcf6ea] shadow-[3px_3px_0_#18110f]">
              <span
                aria-hidden="true"
                className={cn(
                  "h-2 w-2 rounded-full transition-transform duration-150",
                  beat.isAccent ? "scale-125 bg-[#fcf6ea]" : "scale-100 bg-[#18110f]"
                )}
              />
              <span>Creative Arenas · Drag Or Click Cards</span>
            </div>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.94] tracking-tight text-ink sm:text-6xl lg:text-7xl">
              Off-Stage Events
            </h1>
          </div>

          <div className="flex flex-col items-center gap-3 lg:items-end">
            <p className="max-w-md text-center text-sm font-medium leading-relaxed text-ink/75 lg:text-right">
              Hands-on arenas celebrating fireless culinary inventiveness, character cosplay,
              and upcycled structural art.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] lg:justify-end">
              {arenas.map((ev, idx) => {
                const meta = getMeta(ev, idx);
                const isCurrent = idx === activeIdx;
                return (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    className={cn(
                      "rounded-full border px-3.5 py-1.5 transition-all",
                      isCurrent
                        ? "border-[#18110f] bg-[#1b1514] font-bold text-[#f5b841] shadow-[2px_2px_0_#d9381e]"
                        : "border-[#18110f]/20 bg-surface text-ink/70 hover:border-[#18110f]"
                    )}
                  >
                    {meta.code} · {ev.title}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main 12-Col Spatial Split: Left = 3D Interactive Fanned Stack | Right = Kinetic Details */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT: 3D FANNED EXHIBITION BINDER */}
          <div className="offstage-stagger relative flex h-[400px] items-center justify-center sm:h-[510px] lg:col-span-6">
            {/* Rotating Calibrated Concentric Stamp Ring */}
            <div
              aria-hidden="true"
              className={cn(
                "pointer-events-none absolute h-[300px] w-[300px] rounded-full border border-dashed border-[#18110f]/20 sm:h-[440px] sm:w-[440px]",
                isDesktopPointer && !prefersReducedMotion && "animate-[spin_36s_linear_infinite]"
              )}
            />

            <div className="relative flex h-[340px] w-[min(74vw,310px)] items-center justify-center sm:h-[450px] sm:w-full sm:max-w-[380px]">
              {arenas.map((ev, idx) => {
                const n = arenas.length;
                // Cyclic offset in {-1, 0, +1} for 3 items
                const rel = ((idx - activeIdx + n + Math.floor(n / 2)) % n) - Math.floor(n / 2);
                const isFront = rel === 0;
                const meta = getMeta(ev, idx);
                const noMobileMotion = !isDesktopPointer || prefersReducedMotion;

                const targetX = rel * (isDesktopPointer ? 78 : 24);
                const targetY = Math.abs(rel) * 16;
                const targetRotate = rel * (isDesktopPointer ? 9 : 6);
                const targetScale = isFront ? 1 : 0.88;

                return (
                  <motion.div
                    key={ev.id}
                    drag={isFront && !noMobileMotion ? "x" : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.28}
                    onDragEnd={isFront && !noMobileMotion ? handleDragEnd : undefined}
                    onClick={() => {
                      if (!isFront) setActiveIdx(idx);
                    }}
                    onPointerMove={isFront ? handleFrontMove : undefined}
                    onPointerLeave={isFront ? () => setFrontTilt({ rx: 0, ry: 0 }) : undefined}
                    animate={{
                      x: targetX,
                      y: targetY,
                      rotate: targetRotate,
                      scale: targetScale,
                      zIndex: isFront ? 30 : 20 - Math.abs(rel),
                      opacity: isFront ? 1 : 0.78,
                    }}
                    transition={
                      noMobileMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 230, damping: 24, mass: 0.9 }
                    }
                    whileHover={!isFront && !noMobileMotion ? { y: targetY - 10, opacity: 0.96 } : undefined}
                    data-cursor={isFront ? "drag" : "view"}
                    className={cn(
                      "group absolute inset-0 select-none",
                      isFront ? "cursor-grab active:cursor-grabbing" : "cursor-pointer"
                    )}
                  >
                    <div
                      className={cn(
                        "relative flex h-full w-full flex-col justify-between overflow-hidden rounded-[2rem] border-2 bg-[#1b1514] transition-transform duration-200 ease-out",
                        isFront
                          ? "border-[#f5b841] shadow-[0_32px_68px_rgba(217,56,30,0.34)]"
                          : "border-[#4a231c] shadow-[0_16px_30px_rgba(24,17,15,0.28)]"
                      )}
                      style={
                        isFront && !prefersReducedMotion
                          ? {
                              transform: `perspective(1000px) rotateX(${frontTilt.rx}deg) rotateY(${frontTilt.ry}deg)`,
                            }
                          : undefined
                      }
                    >
                      <Image
                        src={ev.image}
                        alt={ev.title}
                        fill
                        sizes="(max-width: 640px) 330px, 380px"
                        className={cn(
                          "pointer-events-none object-cover transition-transform duration-700",
                          isFront ? "scale-105 opacity-90" : "scale-100 opacity-55"
                        )}
                      />

                      {/* Honeycomb-matched Contrast Scrim + Cursor Spotlight */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0"
                        style={{
                          background: isFront
                            ? "radial-gradient(280px circle at var(--gx, 50%) var(--gy, 40%), rgba(245,184,65,0.24), transparent 68%), linear-gradient(180deg, rgba(24,16,14,0.24) 0%, rgba(14,11,13,0.92) 100%)"
                            : "linear-gradient(180deg, rgba(24,16,14,0.4) 0%, rgba(14,11,13,0.88) 100%)",
                        }}
                      />

                      {/* Specular Diagonal Sweep on Front Card */}
                      {isFront && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-[linear-gradient(115deg,transparent_30%,rgba(255,250,232,0.3)_50%,transparent_70%)] transition-transform duration-700 ease-out group-hover:translate-x-full"
                        />
                      )}

                      {/* Top Floating Stamp Row */}
                      <div className="relative z-10 flex items-center justify-between gap-2 p-5">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#f5b841]/60 bg-[#1b1514]/80 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#f5b841] backdrop-blur-md">
                          <ArenaIcon kind={meta.icon} />
                          {meta.code} · {ev.subtitle}
                        </span>
                        <span className="shrink-0 rounded-full border border-[#fcf6ea]/25 bg-[#1b1514]/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-[#fcf6ea]/85 backdrop-blur-md">
                          {ev.serial}
                        </span>
                      </div>

                      {/* Bottom Card Title */}
                      <div className="relative z-10 p-6">
                        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5b841]">
                          {meta.tag}
                        </p>
                        <h3 className="mt-1 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-[#fcf6ea] drop-shadow-[0_3px_14px_rgba(0,0,0,0.85)] sm:text-4xl">
                          {ev.title}
                        </h3>
                        <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#fcf6ea]/70">
                          {isFront ? "Drag Left / Right Or Tilt" : "Click To Bring Forward"}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* RIGHT: KINETIC ARENA BRIEF & CONTROLS */}
          <div className="offstage-stagger lg:col-span-6">
            <div className="rounded-3xl border-2 border-[#18110f] bg-[#1b1514] p-6 text-[#fcf6ea] shadow-[8px_8px_0_#d9381e,0_26px_65px_rgba(24,17,15,0.2)] sm:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-6"
                >
                  {/* Number + Category Header */}
                  <div className="flex items-start justify-between gap-4 border-b border-[#fcf6ea]/12 pb-5">
                    <div>
                      <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-[#f5b841]">
                        {activeMeta.tag} · {activeEvent.subtitle}
                      </span>
                      <h2 className="mt-2 font-display text-4xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#fcf6ea] sm:text-5xl">
                        {activeEvent.title}
                      </h2>
                    </div>
                    <span className="font-display text-5xl font-extrabold leading-none text-[#f5b841]/30 sm:text-6xl">
                      {activeMeta.code}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-sm leading-relaxed text-[#fcf6ea]/85 sm:text-base">
                    {activeEvent.description}
                  </p>

                  {/* Medium & Focus Strip */}
                  <div className="grid auto-rows-fr gap-3 sm:grid-cols-2">
                    <div className="h-full rounded-2xl border border-[#fcf6ea]/12 bg-[#fcf6ea]/[0.04] p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5b841]">
                        Craft Focus
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#fcf6ea]/85">
                        {activeMeta.medium}
                      </p>
                    </div>
                    <div className="h-full rounded-2xl border border-[#fcf6ea]/12 bg-[#fcf6ea]/[0.04] p-4">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5b841]">
                        On The Floor
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#fcf6ea]/85">
                        {activeMeta.vibe}
                      </p>
                    </div>
                  </div>

                  {/* Venue & Date Metadata */}
                  <div className="flex flex-wrap items-center gap-5 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fcf6ea]/75">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />
                      {activeEvent.dateLabel}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#d9381e]" aria-hidden="true" />
                      {activeEvent.venue}
                    </span>
                  </div>

                  {/* CTAs + Deck Navigation */}
                  <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#fcf6ea]/12 pt-5">
                    <div className="flex flex-wrap items-center gap-3">
                      {isExternal ? (
                        <a
                          href={activeEvent.registrationUrl}
                          {...getExternalLinkProps(activeEvent.registrationUrl)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] shadow-[0_8px_24px_rgba(217,56,30,0.35)] transition-transform hover:scale-[1.03]"
                        >
                          Register
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      ) : (
                        <TransitionLink
                          href={activeEvent.registrationUrl}
                          className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#fcf6ea] shadow-[0_8px_24px_rgba(217,56,30,0.35)] transition-transform hover:scale-[1.03]"
                        >
                          Register
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </TransitionLink>
                      )}

                      <TransitionLink
                        href={`/events/${activeEvent.slug}`}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/25 px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        Full Rulebook
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </TransitionLink>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={cyclePrev}
                        aria-label="Previous off-stage arena"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea]/85 transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={cycleNext}
                        aria-label="Next off-stage arena"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea]/85 transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                      >
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* BOTTOM KINETIC OFF-STAGE RIBBON (Static Scrollable on Mobile) */}
      <div className="no-scrollbar relative z-10 overflow-x-auto border-y-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] py-2.5 text-[#fcf6ea] lg:overflow-hidden">
        <div className="utopia-marquee-track-ltr flex items-center gap-6 whitespace-nowrap px-4 font-mono text-[10px] font-extrabold uppercase tracking-[0.2em] sm:text-[11px] lg:gap-8 lg:px-0 lg:tracking-[0.24em]">
          <div className="flex items-center gap-6 lg:gap-8 lg:pr-8">
            {MARQUEE_STRIP.map((item, idx) => (
              <span key={`off-tk-m-${idx}`} className="inline-flex items-center gap-6 lg:hidden">
                <span>{item}</span>
                <span aria-hidden="true">✦</span>
              </span>
            ))}
            {[...MARQUEE_STRIP, ...MARQUEE_STRIP].map((item, idx) => (
              <span key={`off-tk-a-${idx}`} className="hidden items-center gap-8 lg:inline-flex">
                <span>{item}</span>
                <span aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="hidden items-center gap-8 pr-8 lg:flex">
            {[...MARQUEE_STRIP, ...MARQUEE_STRIP].map((item, idx) => (
              <span key={`off-tk-b-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
