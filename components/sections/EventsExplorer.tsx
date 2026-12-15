"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { ArrowRight } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  DayOneStage,
  EventsViewMode,
} from "@/components/sections/events/DayOneStage";
import { OffstageStage } from "@/components/sections/events/OffstageStage";
import { EVENTS_DATA } from "@/data/events";

export function EventsExplorer() {
  const [activeView, setActiveView] = useState<EventsViewMode>("choose");

  const day1Events = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "day-1"),
    []
  );
  const offstageEvents = useMemo(
    () => EVENTS_DATA.filter((e) => e.dayTrack === "offstage"),
    []
  );

  const switchView = (mode: EventsViewMode) => {
    setActiveView(mode);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "auto" });
    }
  };

  if (activeView === "day-1") {
    return (
      <div className="bg-[#121316]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="On-Stage Competition" />
        <DayOneStage events={day1Events} onSwitchView={switchView} />
      </div>
    );
  }

  if (activeView === "offstage") {
    return (
      <div className="bg-[#08090d]">
        <RouteIntro variant="deck-fan" chapterCode="03" label="Off-Stage Events" />
        <OffstageStage events={offstageEvents} onSwitchView={switchView} />
        <SponsorBanner />
      </div>
    );
  }

  return (
    <div className="overflow-x-clip bg-bg text-ink">
      <RouteIntro variant="deck-fan" chapterCode="03" label="Events & Lineup" />

      {/* Fits cleanly inside a single viewport (zero scrolling needed) */}
      <section className="mx-auto flex min-h-[100dvh] max-w-[1440px] flex-col gap-3 px-4 pb-5 pt-[7.25rem] sm:gap-4 sm:px-8 lg:h-[100dvh] lg:overflow-hidden lg:pb-6 lg:pt-[calc(var(--nav-height)+1.25rem)]">
        <h1
          className="shrink-0 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
          style={{ fontSize: "clamp(2.2rem, 4.4vw, 3.8rem)" }}
        >
          Explore Events.
        </h1>

        <div className="grid flex-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Primary Wide Tile: On-Stage Competition */}
          <button
            type="button"
            onClick={() => switchView("day-1")}
            data-cursor="view"
            className="group relative flex min-h-[260px] items-end overflow-hidden rounded-[1.75rem] border border-ink/20 bg-[#08090d] p-6 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:rounded-[2rem] sm:p-9 md:col-span-7"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/images/events/dance-group-audition.jpg"
                alt="On-Stage Competition"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 58vw"
                className="object-cover opacity-65 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-80"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/45 to-transparent" />
            </div>

            <h2
              className="relative z-10 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.6rem, 5vw, 4.5rem)" }}
            >
              On-Stage Competition
            </h2>
          </button>

          {/* Secondary Tile: Off-Stage Events */}
          <button
            type="button"
            onClick={() => switchView("offstage")}
            data-cursor="view"
            className="group relative flex min-h-[260px] flex-col justify-between overflow-hidden rounded-[1.75rem] border border-ink/20 bg-[#0b0d14] p-6 text-left text-[#fcf6ea] shadow-elev-3 transition-transform duration-500 hover:-translate-y-1 sm:rounded-[2rem] sm:p-9 md:col-span-5"
          >
            <div className="pointer-events-none absolute inset-0 overflow-hidden">
              <Image
                src="/gallery/29.svg"
                alt="Off-Stage Events"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 42vw"
                className="object-cover opacity-45 transition-transform duration-700 group-hover:scale-105 group-hover:opacity-65"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#08090d] via-[#08090d]/55 to-transparent" />
            </div>

            <span className="relative z-10 self-end inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 text-[#fcf6ea] transition-transform duration-300 group-hover:translate-x-1 group-hover:bg-highlight group-hover:text-[#07090f]">
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </span>

            <h2
              className="relative z-10 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em]"
              style={{ fontSize: "clamp(2.4rem, 4.2vw, 3.8rem)" }}
            >
              Off-Stage Events
            </h2>
          </button>
        </div>
      </section>
    </div>
  );
}
