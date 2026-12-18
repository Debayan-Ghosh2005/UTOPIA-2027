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
import { TransitionLink } from "@/components/ui";
import { EventItem } from "@/data/events";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, getExternalLinkProps, isExternalHref } from "@/lib/utils";

export type EventsViewMode = "choose" | "day-1" | "day-2" | "offstage";

function FloatingDayHeader({
  activeView,
  onSwitchView,
}: {
  activeView: EventsViewMode;
  onSwitchView: (mode: EventsViewMode) => void;
}) {
  return (
    <div className="relative z-20 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-center gap-3 px-4 pt-20 sm:justify-between sm:px-8 sm:pt-24 lg:pt-24">
      <button
        type="button"
        onClick={() => onSwitchView("choose")}
        className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-surface px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#18110f] shadow-[3px_3px_0_#18110f] transition-colors hover:bg-[#18110f] hover:text-[#fcf6ea]"
      >
        <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
        All Categories
      </button>

      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em]">
        {(
          [
            { id: "day-1", label: "On-Stage Events" },
            { id: "day-2", label: "Live Performances" },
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
                ? "border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] font-bold text-[#fcf6ea] shadow-[2px_2px_0_#18110f]"
                : "border border-[#18110f]/25 bg-surface font-medium text-[#18110f] hover:border-[#18110f] hover:bg-[#18110f] hover:text-[#fcf6ea]"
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
          <Image
            src={event.image}
            alt={`${event.title} — ${event.subtitle}`}
            fill
            sizes="(max-width: 768px) 85vw, 280px"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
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
          ) : isExternalHref(event.registrationUrl) ? (
            <a
              href={event.registrationUrl}
              {...getExternalLinkProps(event.registrationUrl)}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-accent px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : (
            <TransitionLink
              href={event.registrationUrl}
              className="inline-flex flex-1 items-center justify-center gap-1 rounded-full bg-accent px-3.5 py-2 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea] transition-colors hover:bg-highlight hover:text-[#07090f]"
            >
              Register
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TransitionLink>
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
    const radius = 270;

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
    <div className="overflow-x-clip bg-bg text-ink">
      {/* ACT 1: Sticky 360vh Open Orbital Dial Canvas (Video 1: 00:01–00:07) */}
      <div
        ref={trackRef}
        className={cn(
          "relative w-full bg-bg",
          isDesktopPointer && !prefersReducedMotion ? "h-[360vh]" : "min-h-screen"
        )}
      >
        <section
          aria-label="Day 1 Interactive Orbital Events Stage"
          className={cn(
            "flex w-full flex-col justify-between bg-bg text-ink",
            isDesktopPointer && !prefersReducedMotion
              ? "sticky top-0 min-h-screen overflow-y-auto overflow-x-clip lg:overflow-hidden [@media(max-height:760px)]:overflow-y-auto"
              : "relative min-h-screen overflow-x-clip"
          )}
        >
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <div
              className="absolute -left-24 top-[14%] h-[460px] w-[460px] rounded-full opacity-75 blur-[120px]"
              style={{ background: "radial-gradient(circle, rgba(230,59,34,0.22), transparent 72%)" }}
            />
            <div
              className="absolute -right-20 top-[24%] h-[480px] w-[480px] rounded-full opacity-80 blur-[130px]"
              style={{ background: "radial-gradient(circle, rgba(245,184,65,0.28), transparent 72%)" }}
            />
            <div
              className="absolute bottom-[-10%] left-[38%] h-[380px] w-[520px] rounded-full opacity-65 blur-[120px]"
              style={{ background: "radial-gradient(circle, rgba(217,56,30,0.16), transparent 70%)" }}
            />
            <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/[0.08] lg:h-[780px] lg:w-[780px]" />
            <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.15] lg:h-[560px] lg:w-[560px]" />
          </div>

          <FloatingDayHeader activeView="day-1" onSwitchView={onSwitchView} />

          <div className="relative z-10 mx-auto my-auto grid w-full max-w-[1440px] items-center gap-6 px-4 py-4 sm:px-8 lg:grid-cols-[270px_auto_1fr] lg:gap-7 lg:py-3 xl:grid-cols-[340px_auto_1fr] xl:gap-10">
            {/* Left Orbital Wheel */}
            {isDesktopPointer && !prefersReducedMotion ? (
              <div className="relative hidden h-[480px] items-center justify-center lg:flex xl:h-[580px]">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[#d9381e] drop-shadow-[0_0_10px_rgba(217,56,30,0.45)]"
                >
                  <path
                    d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5L12 0Z"
                    fill="currentColor"
                  />
                </svg>

                <div className="relative flex h-full w-full -translate-x-28 items-center justify-center">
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
                          "absolute h-[94px] w-[94px] overflow-hidden rounded-xl border-2 bg-[#1b1514] shadow-[0_14px_28px_rgba(24,17,15,0.22)] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9381e] xl:h-[104px] xl:w-[104px]",
                          isSelected
                            ? "border-[#d9381e] ring-2 ring-[#f5b841]/70"
                            : "border-[#18110f]/35 hover:border-[#d9381e]"
                        )}
                      >
                        <Image
                          src={node.event.image}
                          alt={node.event.title}
                          fill
                          sizes="104px"
                          className="object-cover"
                        />
                      </button>
                    );
                  })}
                </div>
              </div>
            ) : (
              <div className="flex justify-center gap-3 overflow-x-auto pb-2 sm:justify-start lg:hidden">
                {events.map((ev, idx) => (
                  <button
                    key={ev.id}
                    type="button"
                    onClick={() => {
                      setActiveIdx(idx);
                      setActiveSlot(idx);
                    }}
                    className={cn(
                      "relative h-20 w-20 shrink-0 overflow-hidden rounded-lg border-2 bg-[#1b1514] transition-transform active:scale-95",
                      idx === activeIdx
                        ? "border-[#d9381e] ring-2 ring-[#f5b841]/70"
                        : "border-[#18110f]/30 opacity-75"
                    )}
                  >
                    <Image src={ev.image} alt={ev.title} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Center Layered Overlapping Larger Covers */}
            <div className="relative flex items-center justify-center">
              <div className="relative flex items-center justify-center">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-8 -right-6 hidden aspect-square w-64 overflow-hidden rounded-2xl border-2 border-[#18110f]/75 bg-[#1b1514] opacity-85 shadow-[0_20px_50px_rgba(24,17,15,0.22)] sm:block sm:w-72 lg:w-[290px] xl:w-[370px]"
                >
                  <Image
                    src={backingEvent.image}
                    alt=""
                    fill
                    sizes="370px"
                    className="object-cover saturate-75"
                  />
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={!isDesktopPointer || prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={!isDesktopPointer || prefersReducedMotion ? undefined : { opacity: 0, scale: 0.97, y: -6 }}
                    transition={
                      !isDesktopPointer || prefersReducedMotion
                        ? { duration: 0 }
                        : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
                    }
                    className="relative z-10 aspect-square w-[min(80vw,310px)] overflow-hidden rounded-2xl border-2 border-[#18110f] bg-[#1b1514] shadow-[8px_8px_0_#d9381e] sm:w-[360px] lg:w-[330px] xl:w-[440px]"
                  >
                    <Image
                      src={activeEvent.image}
                      alt={`${activeEvent.title} — ${activeEvent.subtitle}`}
                      fill
                      sizes="(max-width: 768px) 86vw, 440px"
                      className="object-cover"
                      priority
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Right High-Contrast Spec Tracklist & Register CTA */}
            <div className="flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeEvent.id}
                  initial={!isDesktopPointer || prefersReducedMotion ? undefined : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={!isDesktopPointer || prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={
                    !isDesktopPointer || prefersReducedMotion
                      ? { duration: 0 }
                      : { duration: 0.18, ease: [0.22, 1, 0.36, 1] }
                  }
                  className="space-y-4 rounded-3xl border-2 border-[#18110f] bg-[#1b1514] p-5 text-[#fcf6ea] shadow-[8px_8px_0_#d9381e] sm:p-6 xl:space-y-5 xl:p-7"
                >
                  <div className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-highlight">
                    {activeEvent.subtitle} · {activeEvent.dateLabel}
                  </div>

                  <h1 className="font-display text-3xl font-extrabold uppercase leading-[0.94] tracking-[-0.025em] text-[#fcf6ea] sm:text-4xl xl:text-[3.35rem]">
                    {activeEvent.title}
                  </h1>

                  <p className="text-sm leading-relaxed text-[#fcf6ea]/90 sm:text-base">
                    {activeEvent.tagline}
                  </p>

                  <div className="space-y-3 border-t border-[#fcf6ea]/20 pt-4 font-mono text-xs sm:text-[13px]">
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-[#fcf6ea]/80">
                        <span className="text-highlight">01</span> &nbsp;PRIZE POOL
                      </span>
                      <span className="text-right font-semibold text-[#fcf6ea]">
                        {activeEvent.prizePool}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-[#fcf6ea]/80">
                        <span className="text-highlight">02</span> &nbsp;TEAM SIZE
                      </span>
                      <span className="text-right font-semibold text-[#fcf6ea]">
                        {activeEvent.teamSize}
                      </span>
                    </div>
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="shrink-0 text-[#fcf6ea]/80">
                        <span className="text-highlight">03</span> &nbsp;STAGE &amp; TIME
                      </span>
                      <span className="text-right font-semibold text-[#fcf6ea]">
                        {activeEvent.timeLabel} · {activeEvent.venue}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-2 font-mono text-xs uppercase tracking-[0.14em]">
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
                    ) : isExternalHref(activeEvent.registrationUrl) ? (
                      <a
                        href={activeEvent.registrationUrl}
                        {...getExternalLinkProps(activeEvent.registrationUrl)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-bold text-[#fcf6ea] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
                      >
                        Register Now
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <TransitionLink
                        href={activeEvent.registrationUrl}
                        className="inline-flex items-center gap-1.5 rounded-full bg-accent px-6 py-2.5 font-bold text-[#fcf6ea] transition-transform hover:-translate-y-0.5 hover:bg-highlight hover:text-[#07090f]"
                      >
                        Register Now
                        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                      </TransitionLink>
                    )}
                    <TransitionLink
                      href={`/events/${activeEvent.slug}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/35 bg-[#fcf6ea]/8 px-5 py-2.5 font-semibold text-[#fcf6ea] transition-colors hover:border-[#fcf6ea] hover:bg-[#fcf6ea] hover:text-[#07090f]"
                    >
                      Rulebook &amp; Posters
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </TransitionLink>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="relative z-20 mx-auto flex w-full max-w-[1440px] items-center justify-between px-4 pb-6 font-mono text-xs uppercase tracking-[0.2em] text-ink sm:px-8">
            <span>
              <span className="font-bold text-[#d9381e]">0{activeIdx + 1}</span> / 0{events.length} · Scroll Wheel To Rotate Orbit
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => stepSlot(-1)}
                aria-label="Previous Day 1 event on orbital wheel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#18110f] bg-surface text-[#18110f] shadow-[2px_2px_0_#18110f] transition-colors hover:bg-[#18110f] hover:text-[#fcf6ea]"
              >
                <ChevronUp className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => stepSlot(1)}
                aria-label="Next Day 1 event on orbital wheel"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#18110f] bg-surface text-[#18110f] shadow-[2px_2px_0_#18110f] transition-colors hover:bg-[#18110f] hover:text-[#fcf6ea]"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
