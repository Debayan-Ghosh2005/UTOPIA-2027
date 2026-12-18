"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Calendar, Clock, MapPin, Moon, Sparkles, Sun } from "lucide-react";
import { RouteIntro, useSkin } from "@/components/MotionSystem";
import { SponsorBanner } from "@/components/SponsorBanner";
import { Badge, TBA } from "@/components/ui";
import { SCHEDULE_DAYS, SCHEDULE_SLOTS } from "@/data/site";
import { useBeatClock, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export function ScheduleTimeline() {
  const [activeDay, setActiveDay] = useState<"day-1" | "day-2">("day-1");
  const [activeSlotIdx, setActiveSlotIdx] = useState<number>(0);

  const dialContainerRef = useRef<HTMLDivElement>(null);
  const handRef = useRef<HTMLDivElement>(null);
  const { skin } = useSkin();
  const beatSnapshot = useBeatClock("beat");
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  const InteractiveRing = skin.motifs.InteractiveRing;

  const dayMeta = SCHEDULE_DAYS.find((d) => d.id === activeDay) ?? SCHEDULE_DAYS[0];

  const slots = useMemo(() => {
    return SCHEDULE_SLOTS.filter((slot) => slot.day === activeDay);
  }, [activeDay]);

  useEffect(() => {
    setActiveSlotIdx(0);
  }, [activeDay]);

  // Desktop sticky Astrolabe Clock Hand synced to scroll depth
  useEffect(() => {
    if (!isDesktopPointer || prefersReducedMotion || !dialContainerRef.current || !handRef.current) {
      return;
    }

    const ctx = gsap.context(() => {
      gsap.to(handRef.current, {
        rotation: 280,
        ease: "none",
        scrollTrigger: {
          trigger: dialContainerRef.current,
          start: "top 30%",
          end: "bottom 70%",
          scrub: 0.4,
        },
      });
    }, dialContainerRef);

    return () => ctx.revert();
  }, [isDesktopPointer, prefersReducedMotion, slots]);

  const activeSlot = slots[activeSlotIdx] ?? slots[0];
  const isEvening =
    activeSlot &&
    (activeSlot.time.includes("PM") &&
      ((parseInt(activeSlot.time, 10) >= 5 && parseInt(activeSlot.time, 10) !== 12) ||
        activeSlot.time.includes("TBA")));

  return (
    <div className="relative overflow-x-clip bg-bg text-ink">
      {/* Matching Events Page Warm Halos & Concentric Acoustic Rings */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute left-1/2 top-1/3 h-[640px] w-[640px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 blur-[130px]"
          style={{ background: "radial-gradient(circle, rgba(235, 94, 40, 0.22), transparent 70%)" }}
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

      <RouteIntro
        variant="orbital-dial"
        chapterCode="04"
        label="Solar Astrolabe"
      />

      <section className="relative z-10 mx-auto max-w-[1360px] px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-10">
        {/* Top Horizon Header */}
        <div className="flex flex-col items-center justify-between gap-6 border-b border-[#18110f]/15 pb-8 text-center lg:flex-row lg:items-end lg:text-left">
          <div className="flex flex-col items-center space-y-3 lg:items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-4 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#fcf6ea] shadow-[3px_3px_0_#18110f]">
              {isEvening ? <Moon className="h-3 w-3" /> : <Sun className="h-3 w-3" />}
              Program Timeline · {dayMeta.dateLabel}
            </span>
            <h1
              className="font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
              style={{ fontSize: "clamp(2.6rem, 6.2vw, 5.4rem)" }}
            >
              Schedule Announcing Soon.
            </h1>
            <p className="max-w-xl text-sm font-medium leading-relaxed text-ink-muted sm:text-base">
              {dayMeta.subtitle}
            </p>
          </div>

          {/* Day 01 / Day 02 Pill Switcher */}
          <div
            role="tablist"
            aria-label="Program days"
            className="flex flex-wrap justify-center gap-2 self-center rounded-full border-2 border-[#18110f] bg-surface p-1.5 shadow-[4px_4px_0_#18110f] lg:self-auto"
          >
            {SCHEDULE_DAYS.map((day) => {
              const active = day.id === activeDay;
              return (
                <button
                  key={day.id}
                  role="tab"
                  aria-selected={active}
                  type="button"
                  onClick={() => setActiveDay(day.id)}
                  className={cn(
                    "rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wider transition-all",
                    active
                      ? "bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] text-[#fcf6ea] shadow-[2px_2px_0_#18110f]"
                      : "text-ink/75 hover:text-ink"
                  )}
                >
                  {day.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop Astrolabe + Scannable Program Slots */}
        <div ref={dialContainerRef} className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Desktop Only Sticky Espresso Astrolabe Dial */}
          <aside className="hidden lg:col-span-5 lg:block">
            <div className="sticky top-28 rounded-[2rem] border-2 border-[#18110f] bg-[#1b1514] p-8 text-[#fcf6ea] shadow-[8px_8px_0_#d9381e]">
              <div className="flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
                <span>Program Astrolabe</span>
                <span>{dayMeta.label} · Beat {String(beatSnapshot.beat).padStart(2, "0")}</span>
              </div>

              <div className="relative mx-auto my-8 flex h-64 w-64 items-center justify-center">
                <InteractiveRing className="h-full w-full text-[#f5b841]/55" />
                <div className="absolute inset-6 rounded-full border border-dashed border-[#fcf6ea]/25" />
                {/* Rotating Clock Hand */}
                <div
                  ref={handRef}
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                >
                  <div className="h-24 w-[2px] -translate-y-12 origin-bottom rounded-full bg-gradient-to-t from-[#d9381e] to-[#f5b841] shadow-[0_0_16px_rgba(245,184,65,0.65)]" />
                </div>
                <div className="z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border-2 border-[#f5b841] bg-[#1b1514] text-center shadow-2xl">
                  <span className="font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
                    Status
                  </span>
                  <span className="mt-0.5 font-display text-sm font-bold text-[#fcf6ea] tabular-nums-strict">
                    {activeSlot?.time ?? "TBA"}
                  </span>
                </div>
              </div>

              {activeSlot && (
                <div className="border-t border-[#fcf6ea]/15 pt-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#f5b841]">
                    {activeSlot.category} · {activeSlot.venue}
                  </p>
                  <h2 className="mt-1 font-display text-2xl font-bold text-[#fcf6ea]">
                    {activeSlot.title}
                  </h2>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#fcf6ea]/75">
                    {activeSlot.description}
                  </p>
                </div>
              )}
            </div>
          </aside>

          {/* Scannable Schedule Slots (Desktop + Plain Mobile List) */}
          <div className="space-y-4 lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#d9381e]">
              {SCHEDULE_SLOTS.length > 0
                ? `${dayMeta.label} Lineup (${slots.length} Slots)`
                : "Official Schedule"}
            </h2>

            {slots.length > 0 ? (
              slots.map((slot, idx) => {
                const isSelected = idx === activeSlotIdx;
                return (
                  <div
                    key={slot.id}
                    onMouseEnter={() => setActiveSlotIdx(idx)}
                    onClick={() => setActiveSlotIdx(idx)}
                    className={cn(
                      "rounded-2xl border-2 p-5 transition-all sm:p-6",
                      isSelected
                        ? "border-[#f5b841] bg-[#1b1514] text-[#fcf6ea] shadow-[6px_6px_0_#d9381e]"
                        : "border-[#18110f]/30 bg-surface text-ink shadow-[4px_4px_0_#18110f] hover:border-[#d9381e]"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-3 py-1 font-mono text-xs font-bold text-[#fcf6ea] tabular-nums-strict">
                          <Clock className="h-3 w-3" aria-hidden="true" />
                          {slot.time}
                        </span>
                        <span
                          className={cn(
                            "rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider",
                            isSelected
                              ? "border-[#fcf6ea]/25 text-[#fcf6ea]/85"
                              : "border-[#18110f]/25 text-ink/80"
                          )}
                        >
                          {slot.category}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {slot.isFeatured && (
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#f5b841]">
                            <Sparkles className="h-3 w-3" /> Flagship
                          </span>
                        )}
                        {slot.isTBA && <Badge variant="tba">TBA</Badge>}
                      </div>
                    </div>

                    <div className="mt-3">
                      {slot.subtitle && (
                        <p className="font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#d9381e]">
                          {slot.subtitle}
                        </p>
                      )}
                      <h3
                        className={cn(
                          "mt-0.5 font-display text-2xl font-bold",
                          isSelected ? "text-[#fcf6ea]" : "text-ink"
                        )}
                      >
                        {slot.title}
                      </h3>
                      <p
                        className={cn(
                          "mt-1.5 text-sm leading-relaxed",
                          isSelected ? "text-[#fcf6ea]/80" : "text-ink-muted"
                        )}
                      >
                        {slot.description}
                      </p>
                    </div>

                    <div
                      className={cn(
                        "mt-4 flex flex-wrap items-center gap-4 border-t pt-3 text-xs",
                        isSelected
                          ? "border-[#fcf6ea]/15 text-[#fcf6ea]/70"
                          : "border-[#18110f]/12 text-ink-muted"
                      )}
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-[#f5b841]" aria-hidden="true" />
                        {slot.venue}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#d9381e]" aria-hidden="true" />
                        {dayMeta.dateLabel}
                      </span>
                    </div>
                  </div>
                );
              })
            ) : SCHEDULE_SLOTS.length === 0 ? (
              <TBA
                badgeText="29–30 Jan 2027"
                title="Detailed Event Timings Announcing Soon"
                description="UTOPIA 2K27 takes place on 29 & 30 January 2027 at MCKV Institute of Engineering, Liluah, Howrah. The event-wise schedule will be published here once finalised."
                className="rounded-3xl border-2 border-[#18110f] bg-surface shadow-[6px_6px_0_#d9381e]"
              />
            ) : (
              <TBA
                badgeText="Filtered Out"
                title="No schedule slots match that filter"
                description="Switch back to All categories to view the full day timeline."
                className="rounded-3xl border-2 border-[#18110f] bg-surface shadow-[6px_6px_0_#d9381e]"
              />
            )}
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
