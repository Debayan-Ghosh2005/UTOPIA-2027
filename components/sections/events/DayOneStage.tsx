"use client";

import Image from "next/image";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EventItem } from "@/data/events";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, getExternalLinkProps } from "@/lib/utils";

export type EventsViewMode = "choose" | "day-1" | "offstage";

function FloatingDayHeader({
  activeView,
  onSwitchView,
}: {
  activeView: EventsViewMode;
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-4 pt-28 sm:px-8 sm:pt-32 lg:pt-28">
      <button
        type="button"
        onClick={() => onSwitchView("choose")}
        className="inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/5 px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:bg-[#fcf6ea] hover:text-[#07090f]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All Categories
      </button>

      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
        {(
          [
            { id: "day-1", label: "On-Stage Competition" },
            { id: "offstage", label: "Off-Stage Events" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onSwitchView(tab.id)}
            className={cn(
              "rounded-full px-3.5 py-1 transition-colors",
              activeView === tab.id
                ? "bg-[#fcf6ea] font-bold text-[#07090f]"
                : "border border-[#fcf6ea]/20 text-[#fcf6ea]/70 hover:border-[#fcf6ea] hover:text-[#fcf6ea]"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/**
 * Glowing 3D Collector Foil Card inspired by Video 2 (00:01–00:05).
 * Tilts dynamically with pointer, glows along golden rim, and holds Register + Brief actions.
 */
export function CollectorFoilCard({
  event,
  index,
  elevated,
}: {
  event: EventItem;
  index: number;
  elevated?: boolean;
}) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [tilt, setTilt] = useState({ rx: 0, ry: -6 + (index % 2 === 0 ? -3 : 4) });

  return (
    <article
      onPointerMove={(e) => {
        if (!isDesktopPointer || prefersReducedMotion) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
        const ny = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
        setTilt({ rx: -ny * 18, ry: nx * 22 });
      }}
      onPointerLeave={() =>
        setTilt({ rx: 0, ry: -5 + (index % 2 === 0 ? -3 : 4) })
      }
      data-cursor="view"
      className={cn(
        "group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-highlight/40 bg-[#0d0e15] p-3.5 text-[#fcf6ea] shadow-[0_24px_65px_rgba(0,0,0,0.75)] transition-transform duration-300 ease-out",
        elevated && "lg:-translate-y-7"
      )}
      style={{
        transform: prefersReducedMotion
          ? undefined
          : `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
      }}
    >
      {/* Golden radiant edge shimmer on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-highlight/35 via-transparent to-accent/35 opacity-45 transition-opacity duration-500 group-hover:opacity-95"
      />

      <div className="relative z-10 overflow-hidden rounded-xl bg-[#07080d]">
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          {event.slug === "octet" || event.slug === "band-performance" ? (
            <div className="flex h-full w-full flex-col justify-center bg-[radial-gradient(circle_at_30%_20%,rgba(232,68,42,0.16),transparent_60%),#08090e] p-5" />
          ) : (
            <Image
              src={event.image}
              alt={`${event.title} — ${event.subtitle}`}
              fill
              sizes="(max-width: 768px) 85vw, 280px"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090a10] via-[#090a10]/20 to-transparent" />
          <div className="absolute inset-x-3 top-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
            <span className="rounded bg-[#07080d]/85 px-2 py-0.5 text-highlight backdrop-blur-sm">
              {event.serial}
            </span>
            <span className="rounded bg-[#fcf6ea]/90 px-2 py-0.5 font-bold text-[#07080d]">
              {event.category}
            </span>
          </div>

          <div className="absolute inset-x-3 bottom-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-highlight">
              {event.subtitle}
            </p>
            <h3 className="mt-0.5 font-display text-2xl font-extrabold uppercase tracking-tight text-[#fcf6ea]">
              {event.title}
            </h3>
          </div>
        </div>
      </div>

      <div className="relative z-10 mt-3 space-y-2.5 px-1 pb-0.5">
        <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.15em] text-[#fcf6ea]/70">
          <span>{event.prizePool}</span>
          <span>{event.timeLabel}</span>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {event.subEvents?.length ? (
            <>
              <a
                href={event.subEvents[0].registrationUrl}
                {...getExternalLinkProps(event.subEvents[0].registrationUrl)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-accent px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
              >
                Group Dance
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
              <a
                href={event.subEvents[1].registrationUrl}
                {...getExternalLinkProps(event.subEvents[1].registrationUrl)}
                className="inline-flex flex-1 items-center justify-center gap-1 rounded-full border border-highlight/50 bg-highlight/15 px-3 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-highlight transition-colors hover:bg-highlight hover:text-[#07090f]"
              >
                Solo &amp; Duo
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </>
          ) : (
            <a
              href={event.registrationUrl}
              {...getExternalLinkProps(event.registrationUrl)}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-accent px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          )}
          <TransitionLink
            href={`/events/${event.slug}`}
            className="inline-flex items-center justify-center gap-1 rounded-full border border-[#fcf6ea]/25 px-3 py-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#fcf6ea]/85 transition-colors hover:border-highlight hover:text-highlight"
          >
            Brief
            <ArrowRight className="h-3 w-3" aria-hidden="true" />
          </TransitionLink>
        </div>
      </div>
    </article>
  );
}

/**
 * DAY 1 EXPERIENCE:
 * Act 1 (Top): Open Full-Screen Lorenzi Orbital Dial Showcase (Video 1: 00:01–00:07)
 * Act 2 (Below): Diagonal Field-Ruler Cutaway + Horizontal 3D Foil Collector Rail (Video 2: 00:01–00:05)
 * Zero normal static card grids anywhere.
 */
export function DayOneStage({
  events,
  onSwitchView,
}: {
  events: EventItem[];
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(0);
  const [activeSlot, setActiveSlot] = useState(0);

  const orbitalNodes = useMemo(() => {
    if (events.length === 0) return [];
    const totalSlots = Math.max(12, events.length * 3);
    return Array.from({ length: totalSlots }, (_, slotIdx) => ({
      slotIdx,
      eventIdx: slotIdx % events.length,
      event: events[slotIdx % events.length],
    }));
  }, [events]);

  const wheelNodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const targetRotationRef = useRef(0);
  const currentRotationRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);

  const scrollToEventIndex = useCallback(
    (targetIdx: number) => {
      const clamped = Math.max(0, Math.min(events.length - 1, targetIdx));
      if (isDesktopPointer && !prefersReducedMotion && trackRef.current) {
        const el = trackRef.current;
        const top = el.getBoundingClientRect().top + window.scrollY;
        const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
        const targetY =
          events.length > 1
            ? top + (clamped / (events.length - 1)) * scrollable
            : top;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      } else {
        targetRotationRef.current = clamped;
        setActiveSlot(clamped);
        setActiveIdx(clamped);
      }
    },
    [events.length, isDesktopPointer, prefersReducedMotion]
  );

  const stepSlot = useCallback(
    (delta: -1 | 1) => {
      if (events.length === 0) return;
      const next = (activeIdx + delta + events.length) % events.length;
      scrollToEventIndex(next);
    },
    [activeIdx, events.length, scrollToEventIndex]
  );

  const jumpToSlot = useCallback(
    (slotIdx: number, eventIdx: number) => {
      setActiveSlot(slotIdx);
      scrollToEventIndex(eventIdx);
    },
    [scrollToEventIndex]
  );

  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const updateFromScroll = () => {
      const el = trackRef.current;
      if (!el || events.length <= 1) return;
      const rect = el.getBoundingClientRect();
      const scrollable = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.max(0, Math.min(1, -rect.top / scrollable));
      const continuousIdx = progress * (events.length - 1);
      targetRotationRef.current = continuousIdx;
      const nearest = Math.round(continuousIdx);
      setActiveIdx((prev) => (prev === nearest ? prev : nearest));
      setActiveSlot((prev) => (prev === nearest ? prev : nearest));
    };

    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    window.addEventListener("resize", updateFromScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateFromScroll);
      window.removeEventListener("resize", updateFromScroll);
    };
  }, [isDesktopPointer, prefersReducedMotion, events.length]);

  useEffect(() => {
    if (prefersReducedMotion || !isDesktopPointer || orbitalNodes.length === 0) return;

    const total = orbitalNodes.length;
    const radius = 250;

    let rafId = 0;
    const animateWheel = () => {
      rafId = requestAnimationFrame(animateWheel);
      currentRotationRef.current +=
        (targetRotationRef.current - currentRotationRef.current) * 0.11;

      const curRot = currentRotationRef.current;
      for (let i = 0; i < total; i += 1) {
        const el = wheelNodeRefs.current[i];
        if (!el) continue;

        const rel = i - curRot;
        const angle = (rel / total) * Math.PI * 2;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;

        const focusWeight = Math.max(0, Math.cos(angle));
        const scale = 0.64 + focusWeight * 0.46;
        const opacity = 0.24 + focusWeight * 0.76;

        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(Math.round(10 + focusWeight * 20));
      }
    };

    rafId = requestAnimationFrame(animateWheel);
    return () => cancelAnimationFrame(rafId);
  }, [orbitalNodes.length, prefersReducedMotion, isDesktopPointer]);

  const activeEvent = events[activeIdx] ?? events[0];
  const backingEvent = events[(activeIdx + 1) % Math.max(1, events.length)] ?? activeEvent;

  if (!activeEvent) return null;

  return (
    <div className="bg-[#121316] text-[#fcf6ea]">
      {/* ACT 1: Sticky 360vh Open Orbital Dial Canvas (Video 1: 00:01–00:07) */}
      <div
        ref={trackRef}
        className={cn(
          "relative w-full bg-[#121316]",
          isDesktopPointer && !prefersReducedMotion ? "h-[360vh]" : "min-h-screen"
        )}
      >
        <section
          aria-label="Day 1 Interactive Orbital Events Stage"
          className={cn(
            "sticky top-0 flex w-full flex-col justify-between overflow-hidden bg-[#121316]",
            isDesktopPointer && !prefersReducedMotion ? "h-screen" : "min-h-screen"
          )}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute left-[18%] top-[18%] h-[420px] w-[420px] rounded-full opacity-20 blur-[120px]"
              style={{ background: "radial-gradient(circle, rgba(255,255,255,0.45), transparent 70%)" }}
            />
            <div
              className="absolute right-[10%] top-[28%] h-[460px] w-[460px] rounded-full opacity-20 blur-[130px]"
              style={{ background: "radial-gradient(circle, rgba(215,195,175,0.35), transparent 72%)" }}
            />
            <div
              className="absolute bottom-[-8%] left-[42%] h-[360px] w-[520px] rounded-full opacity-20 blur-[120px]"
              style={{ background: "radial-gradient(circle, rgba(200,75,38,0.22), transparent 70%)" }}
            />
          </div>

          <FloatingDayHeader activeView="day-1" onSwitchView={onSwitchView} />

          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-8 px-4 py-8 sm:px-8 lg:grid-cols-12 lg:gap-4 lg:py-4">
            {/* Left Orbital Wheel */}
            {isDesktopPointer && !prefersReducedMotion ? (
              <div className="relative hidden h-[560px] items-center justify-center lg:col-span-4 lg:flex">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[#fcf6ea]/80 drop-shadow-[0_0_8px_rgba(255,255,255,0.65)]"
                >
                  <path
                    d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                    fill="currentColor"
                  />
                </svg>

                <div className="relative flex h-full w-full -translate-x-24 items-center justify-center">
                  {orbitalNodes.map((node, i) => {
                    const isSelected =
                      ((activeSlot % orbitalNodes.length) + orbitalNodes.length) %
                        orbitalNodes.length ===
                      i;
                    return (
                      <button
                        key={node.slotIdx}
                        ref={(el) => {
                          wheelNodeRefs.current[i] = el;
                        }}
                        type="button"
                        onClick={() => jumpToSlot(i, node.eventIdx)}
                        aria-label={`Select Day 1 event ${node.event.title}`}
                        className={cn(
                          "absolute h-[66px] w-[66px] overflow-hidden border bg-[#191b22] shadow-[0_14px_30px_rgba(0,0,0,0.6)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight",
                          isSelected
                            ? "border-[#fcf6ea] ring-2 ring-[#fcf6ea]/45"
                            : "border-[#fcf6ea]/20 hover:border-[#fcf6ea]/70"
                        )}
                      >
                        {node.event.slug === "octet" || node.event.slug === "band-performance" ? (
                          <div className="flex h-full w-full items-center justify-center bg-[#121319] px-1 text-center font-mono text-[9px] font-bold uppercase tracking-wider text-[#fcf6ea]">
                            {node.event.serial}
                          </div>
                        ) : (
                          <Image
                            src={node.event.image}
                            alt={node.event.title}
                            fill
                            sizes="68px"
                            className="object-cover"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex gap-2.5 overflow-x-auto pb-2 lg:hidden">
                {events.map((ev, idx) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setActiveSlot(idx);
                    }}
                    className={cn(
                      "relative h-16 w-16 shrink-0 overflow-hidden border transition-transform active:scale-95",
                      idx === activeIdx
                        ? "border-[#fcf6ea] ring-2 ring-[#fcf6ea]/45"
                        : "border-[#fcf6ea]/20 opacity-60"
                    )}
                  >
                    {ev.slug === "octet" || ev.slug === "band-performance" ? (
                      <div className="flex h-full w-full items-center justify-center bg-[#121319] font-mono text-[9px] font-bold text-[#fcf6ea]">
                        {ev.serial}
                      </div>
                    ) : (
                      <Image src={ev.image} alt={ev.title} fill sizes="64px" className="object-cover" />
                    )}
                  </button>
                ))}
              </div>
            )}

            {/* Center Layered Overlapping Dual Covers */}
            <div className="relative flex items-center justify-center lg:col-span-4">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 -right-8 hidden aspect-square w-64 overflow-hidden border border-[#fcf6ea]/15 bg-[#1b1c22] opacity-80 shadow-[0_24px_60px_rgba(0,0,0,0.65)] sm:block lg:w-72"
                >
                  {backingEvent.slug === "octet" || backingEvent.slug === "band-performance" ? (
                    <div className="flex h-full w-full items-center justify-center bg-[#16171d] font-display text-2xl font-extrabold uppercase tracking-tight text-[#fcf6ea]/25">
                      {backingEvent.title}
                    </div>
                  ) : (
                    <Image
                      src={backingEvent.image}
                      alt=""
                      fill
                      sizes="288px"
                      className="object-cover saturate-75"
                    />
                  )}
                </div>

                <AnimatePresence mode="popLayout">
                  <motion.div
                    key={activeEvent.id}
                    initial={{ opacity: 0, scale: 0.96, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96, y: -8 }}
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 aspect-square w-72 overflow-hidden border border-[#fcf6ea]/25 bg-[#16171d] shadow-[0_32px_90px_rgba(0,0,0,0.78)] sm:w-80 lg:w-[340px]"
                  >
                    {activeEvent.slug === "octet" || activeEvent.slug === "band-performance" ? (
                      <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_30%_25%,rgba(232,68,42,0.18),transparent_65%),#121319] p-7">
                        <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-highlight">
                          {activeEvent.serial} · {activeEvent.category}
                        </span>
                        <div>
                          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/65">
                            {activeEvent.subtitle}
                          </p>
                          <p className="mt-2 font-display text-4xl font-extrabold uppercase tracking-tight text-[#fcf6ea]">
                            {activeEvent.title}
                          </p>
                        </div>
                        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/55">
                          On-Stage Competition
                        </span>
                      </div>
                    ) : (
                      <Image
                        src={activeEvent.image}
                        alt={`${activeEvent.title} — ${activeEvent.subtitle}`}
                        fill
                        sizes="(max-width: 768px) 85vw, 340px"
                        className="object-cover"
                        priority
                      />
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right Minimal Spec Tracklist & Register CTA */}
            <div className="flex flex-col justify-center lg:col-span-4 lg:pl-8">
              <AnimatePresence mode="popLayout">
                <motion.div
                  key={activeEvent.id}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className="space-y-5"
                >
                  <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#fcf6ea]/60">
                    {activeEvent.subtitle} · {activeEvent.dateLabel}
                  </div>

                  <h1 className="font-display text-3xl font-bold uppercase tracking-[-0.02em] text-[#fcf6ea] sm:text-5xl">
                    {activeEvent.title}
                  </h1>

                  <div className="space-y-2.5 border-t border-[#fcf6ea]/20 pt-4 font-mono text-xs">
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#fcf6ea]/75">01 &nbsp; PRIZE POOL</span>
                      <span className="font-semibold text-[#fcf6ea]">{activeEvent.prizePool}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#fcf6ea]/75">02 &nbsp; TEAM SIZE</span>
                      <span className="font-semibold text-[#fcf6ea]">{activeEvent.teamSize}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-[#fcf6ea]/75">03 &nbsp; STAGE &amp; TIME</span>
                      <span className="font-semibold text-[#fcf6ea]">
                        {activeEvent.timeLabel} · {activeEvent.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-3 font-mono text-xs uppercase tracking-[0.16em]">
                    {activeEvent.subEvents?.length ? (
                      <>
                        {activeEvent.subEvents.map((sub, idx) => (
                          <a
                            key={sub.id}
                            href={sub.registrationUrl}
                            {...getExternalLinkProps(sub.registrationUrl)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 font-bold transition-transform hover:-translate-y-0.5",
                              idx === 0
                                ? "bg-accent text-[#fcf6ea] hover:bg-highlight hover:text-[#07090f]"
                                : "border border-highlight/60 bg-highlight/15 text-highlight hover:bg-highlight hover:text-[#07090f]"
                            )}
                          >
                            {sub.registrationLabel}
                            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        ))}
                      </>
                    ) : (
                      <a
                        href={activeEvent.registrationUrl}
                        {...getExternalLinkProps(activeEvent.registrationUrl)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-bold text-[#fcf6ea] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
                      >
                        Register Now
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                    <TransitionLink
                      href={`/events/${activeEvent.slug}`}
                      className="inline-flex items-center gap-1.5 text-[#fcf6ea]/75 transition-colors hover:text-[#fcf6ea]"
                    >
                      Rulebook &amp; Posters
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </TransitionLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pb-6 font-mono text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/75 sm:px-8">
            <span>
              0{activeIdx + 1} / 0{events.length} · Scroll Wheel To Rotate Orbit
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepSlot(-1)}
                aria-label="Previous Day 1 event on orbital wheel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07090f]"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepSlot(1)}
                aria-label="Next Day 1 event on orbital wheel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#fcf6ea]/25 text-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07090f]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* ACT 2 (Scrolled below Orbit): 3D Foil Collector Cards */}
      <section
        aria-label="Day 1 Signature Collector Deck"
        className="relative overflow-hidden border-t border-[#fcf6ea]/10 bg-[#09090d] px-4 py-20 sm:px-8 sm:py-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#121316] to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-[1380px]">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {events.map((event, idx) => (
              <CollectorFoilCard
                key={event.id}
                event={event}
                index={idx}
                elevated={idx % 2 === 1}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
