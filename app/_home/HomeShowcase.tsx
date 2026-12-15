"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Sparkles,
} from "lucide-react";
import { Button, TransitionLink } from "@/components/ui";
import {
  EVENTS_DATA,
  FLIGHT_OF_FEET_PARTS,
  L_ALLURE_DETAILS,
  MUSIC_SHARED_LINKS,
} from "@/data/events";
import { HOME_SPONSORS, SPONSORS_PATH, type HomeSponsorLogo } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

const MYSTERY_ATTRACTIONS = [
  {
    id: "day-1-attraction",
    dayLabel: "Day 01 · 29 Jan 2027",
    categoryLabel: "Guest Artist",
    title: "Artist Announcing Soon",
    subtitle: "One Guest Artist · Identity Undisclosed",
    image: "/images/art/artist-day1-silhouette.jpg",
    alt: "Day 01 guest artist silhouette",
    accentHex: "#d9381e",
  },
  {
    id: "day-2-attraction",
    dayLabel: "Day 02 · 30 Jan 2027",
    categoryLabel: "Band & DJ",
    title: "Band & DJ Announcing Soon",
    subtitle: "One Musical Band & One DJ · Identities Undisclosed",
    image: "/images/art/artist-day2-silhouette.jpg",
    alt: "Day 02 band and DJ silhouette",
    accentHex: "#f5b841",
  },
] as const;

const COMPETITIONS = EVENTS_DATA.filter((event) => event.dayTrack !== "day-2");
const LIVE_AUDITION_SLUGS = new Set([
  "octet",
  "flight-of-feet",
  "l-allure",
  "band-performance",
]);
const INITIAL_SPOTLIGHT_INDEX = Math.max(
  0,
  COMPETITIONS.findIndex((event) => event.slug === "flight-of-feet")
);
const CYCLE_INTERVAL_MS = 3000;

function LineupReveal() {
  const sectionRef = useRef<HTMLElement>(null);
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();

  useEffect(() => {
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".attraction-card", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.14,
        ease: "power3.out",
        clearProps: "transform,opacity",
        scrollTrigger: { trigger: sectionRef.current, start: "top 80%", once: true },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [prefersReducedMotion]);

  const handleSpotlightMove = (e: ReactPointerEvent<HTMLElement>) => {
    if (!isDesktopPointer) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
    e.currentTarget.style.setProperty("--spot-x", `${xPct}%`);
    e.currentTarget.style.setProperty("--spot-y", `${yPct}%`);
  };

  return (
    <section
      id="ch-03"
      ref={sectionRef}
      aria-label="Major live attractions announcing soon"
      className="relative overflow-x-clip border-t border-[#fcf6ea]/15 bg-[#070910]/68 py-20 text-[#fcf6ea] sm:py-28"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4 border-b border-[#fcf6ea]/15 pb-6">
          <h2
            className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea]"
            style={{ fontSize: "clamp(2.2rem, 5vw, 4.4rem)" }}
          >
            Major Live Attractions
          </h2>

          <span className="inline-flex items-center gap-2 rounded-full border border-highlight/50 bg-highlight/15 px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-highlight">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Announcing Soon
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {MYSTERY_ATTRACTIONS.map((item) => (
            <div
              key={item.id}
              onPointerMove={handleSpotlightMove}
              className="attraction-card group relative flex aspect-[3/4] max-h-[560px] w-full flex-col justify-between overflow-hidden rounded-[2rem] border border-[#fcf6ea]/15 bg-[#070910] p-6 sm:p-8"
            >
              <Image
                src={item.image}
                alt={item.alt}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-90"
                style={{
                  backgroundImage: `radial-gradient(circle at var(--spot-x, 50%) var(--spot-y, 35%), ${item.accentHex}38 0%, transparent 55%)`,
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/20 to-[#070910]/40"
              />

              <div className="relative z-10 flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#fcf6ea]/25 bg-[#07090f]/80 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-highlight backdrop-blur-md">
                  {item.dayLabel}
                </span>
                <span className="rounded-full border border-highlight/40 bg-highlight/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea] backdrop-blur-md">
                  {item.categoryLabel}
                </span>
              </div>

              <div className="relative z-10 border-t border-[#fcf6ea]/15 pt-4">
                <p className="font-display text-2xl font-bold tracking-tight text-[#fcf6ea] sm:text-3xl">
                  {item.title}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.14em] text-[#fcf6ea]/70">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function SponsorLogoTile({ sponsor }: { sponsor: HomeSponsorLogo }) {
  const cardBody = (
    <div className="group flex h-32 w-64 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#fcf6ea]/25 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight sm:h-40 sm:w-80">
      {sponsor.logo ? (
        <>
          <div className="relative h-24 w-full sm:h-28">
            <Image
              src={sponsor.logo}
              alt={`${sponsor.name} sponsor logo`}
              fill
              sizes="320px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-[#141414]">
            {sponsor.name}
          </span>
        </>
      ) : (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#141414]">
          {sponsor.name}
        </span>
      )}
    </div>
  );

  if (sponsor.href) {
    return (
      <a href={sponsor.href} {...EXTERNAL_LINK_PROPS} aria-label={sponsor.name} className="block focus-visible:outline-none">
        {cardBody}
      </a>
    );
  }

  return cardBody;
}

function HomeSponsorMarquee() {
  if (HOME_SPONSORS.length === 0) return null;
  const repeatedSponsors = [...HOME_SPONSORS, ...HOME_SPONSORS];

  return (
    <div className="mt-10 rounded-3xl border border-highlight/30 bg-[#0a0e1a]/85 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:py-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Previous Year Sponsors · Open For 2K27 Partnerships
        </span>
        <TransitionLink
          href={SPONSORS_PATH}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:text-highlight"
        >
          Partner With UTOPIA 2K27
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </TransitionLink>
      </div>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0a0e1a] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0a0e1a] to-transparent sm:w-20"
        />

        <div className="utopia-marquee-track-ltr flex items-center gap-5 px-2.5">
          <div className="flex items-center gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`dup-${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function HomeShowcase() {
  const { isDesktopPointer, prefersReducedMotion } = useDeviceCapabilities();
  const [activeIdx, setActiveIdx] = useState(INITIAL_SPOTLIGHT_INDEX);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused || prefersReducedMotion || COMPETITIONS.length <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % COMPETITIONS.length);
    }, CYCLE_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, prefersReducedMotion]);

  const activeEvent = COMPETITIONS[activeIdx] ?? COMPETITIONS[0];
  const isFlightActive = activeEvent?.slug === "flight-of-feet";
  const isLAllureActive = activeEvent?.slug === "l-allure";
  const isMusicEventActive =
    activeEvent?.slug === "octet" || activeEvent?.slug === "band-performance";

  const stepSpotlight = (delta: -1 | 1) => {
    if (COMPETITIONS.length === 0) return;
    setActiveIdx((prev) => (prev + delta + COMPETITIONS.length) % COMPETITIONS.length);
  };

  const handleCardSpotlight = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDesktopPointer || prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xPct = Math.round(((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100);
    const yPct = Math.round(((e.clientY - rect.top) / Math.max(rect.height, 1)) * 100);
    e.currentTarget.style.setProperty("--spot-x", `${xPct}%`);
    e.currentTarget.style.setProperty("--spot-y", `${yPct}%`);
  };

  return (
    <div className="relative z-10 overflow-x-clip">
      <LineupReveal />

      <section
        id="ch-04"
        className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#090c14]/78 py-16 text-[#fcf6ea] sm:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-8%] top-[-20%] h-80 w-80 rounded-full opacity-25 blur-[110px]"
          style={{ background: "radial-gradient(circle, rgba(245,184,65,0.65), transparent 70%)" }}
        />

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={prefersReducedMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-5 lg:col-span-5"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-highlight opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-highlight" />
                </span>
                Competitions &amp; Live Registrations
              </span>

              <h2 className="font-display text-3xl font-extrabold uppercase leading-[0.92] tracking-[-0.03em] text-[#fcf6ea] sm:text-5xl">
                Visit Our Events
              </h2>

              <div className="pt-1">
                <Button
                  href="/events"
                  variant="primary"
                  size="lg"
                  magnetic
                  cursorMode="view"
                  className="!rounded-full !border-0 !bg-highlight !px-8 !py-4 !text-sm !font-extrabold !text-[#07090f] shadow-[0_14px_34px_rgba(245,184,65,0.28)] hover:!bg-[#fcf6ea]"
                >
                  Go To Events Page
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </motion.div>

            {activeEvent && (
              <motion.div
                initial={prefersReducedMotion ? undefined : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                onPointerMove={handleCardSpotlight}
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onFocusCapture={() => setIsPaused(true)}
                onBlurCapture={() => setIsPaused(false)}
                className="group relative overflow-hidden rounded-3xl border border-highlight/45 bg-[#0c111e]/92 p-5 shadow-[0_24px_70px_rgba(0,0,0,0.65)] transition-colors duration-300 hover:border-highlight sm:p-6 lg:col-span-7"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  style={{
                    backgroundImage:
                      "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(245,184,65,0.16), transparent 72%)",
                  }}
                />

                <div className="relative z-10 mb-4 flex items-center justify-between gap-2 border-b border-[#fcf6ea]/10 pb-3 font-mono text-[10px] uppercase tracking-[0.18em]">
                  <span className="inline-flex items-center gap-1.5 text-highlight">
                    <span className="h-1.5 w-1.5 rounded-full bg-highlight" aria-hidden="true" />
                    0{activeIdx + 1} / 0{COMPETITIONS.length} ·{" "}
                    {activeEvent.dayTrack === "offstage" ? "Off-Stage" : "On-Stage"}
                  </span>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepSpotlight(-1)}
                      aria-label="Previous featured competition"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
                    >
                      <ChevronLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepSpotlight(1)}
                      aria-label="Next featured competition"
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
                    >
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeEvent.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={prefersReducedMotion ? undefined : { opacity: 0, x: -18 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 flex min-h-[142px] flex-col gap-5 sm:flex-row sm:items-center"
                  >
                    <TransitionLink
                      href={`/events/${activeEvent.slug}`}
                      aria-label={`Open ${activeEvent.title} event page`}
                      className="relative h-28 w-28 shrink-0 -rotate-2 overflow-hidden rounded-2xl border border-[#fcf6ea]/25 bg-[#070910] shadow-elev-3 transition-transform duration-500 group-hover:rotate-0 group-hover:scale-[1.03] sm:h-32 sm:w-32"
                    >
                      <Image
                        src={activeEvent.image}
                        alt={`${activeEvent.title} preview`}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </TransitionLink>

                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex flex-wrap items-center gap-2">
                        {isFlightActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-highlight" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-highlight">
                              18 &amp; 21 Dec · C-401
                            </span>
                          </>
                        ) : isLAllureActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-highlight" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-highlight">
                              Competitive · MCKVIE
                            </span>
                          </>
                        ) : isMusicEventActive ? (
                          <>
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#fcf6ea]">
                              <Flame className="h-3 w-3 text-highlight" aria-hidden="true" />
                              Auditions Open
                            </span>
                            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-highlight">
                              {activeEvent.slug === "octet"
                                ? "18 & 21 Dec · B-406 / B-412"
                                : "10-Min Video Audition"}
                            </span>
                          </>
                        ) : (
                          <>
                            <span className="rounded-full border border-highlight/45 bg-highlight/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-highlight">
                              {activeEvent.category}
                            </span>
                            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/80">
                              {activeEvent.dateLabel}
                            </span>
                          </>
                        )}
                      </div>

                      <div>
                        <h3 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#fcf6ea] sm:text-3xl">
                          {activeEvent.title}
                        </h3>
                        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#fcf6ea]/70">
                          {activeEvent.subtitle}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 pt-0.5">
                        {isFlightActive ? (
                          <>
                            {FLIGHT_OF_FEET_PARTS.map((part, idx) =>
                              part.verifiedRegistrationUrl ? (
                                <a
                                  key={part.id}
                                  href={part.verifiedRegistrationUrl}
                                  {...EXTERNAL_LINK_PROPS}
                                  className={cn(
                                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] transition-all duration-200 hover:-translate-y-0.5",
                                    idx === 0
                                      ? "bg-highlight text-[#07090f] shadow-[0_8px_24px_rgba(245,184,65,0.28)] hover:bg-[#fcf6ea]"
                                      : "border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 text-[#fcf6ea] hover:border-highlight hover:bg-highlight hover:text-[#07090f]"
                                  )}
                                >
                                  {part.id === "solo-duo" ? "Solo & Duo Reg" : "Group Dance Reg"}
                                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                                </a>
                              ) : null
                            )}

                            <TransitionLink
                              href="/events/flight-of-feet"
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/75 transition-colors hover:text-highlight"
                            >
                              Rules &amp; Details
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                          </>
                        ) : isLAllureActive ? (
                          <>
                            <TransitionLink
                              href="/events/l-allure"
                              className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#07090f] shadow-[0_8px_24px_rgba(245,184,65,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcf6ea]"
                            >
                              Register Now
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <a
                              href={L_ALLURE_DETAILS.rulesUrl}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] transition-all duration-200 hover:-translate-y-0.5 hover:border-highlight hover:bg-highlight hover:text-[#07090f]"
                            >
                              Rules PDF
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        ) : isMusicEventActive ? (
                          <>
                            <TransitionLink
                              href={`/events/${activeEvent.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#07090f] shadow-[0_8px_24px_rgba(245,184,65,0.28)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcf6ea]"
                            >
                              Register Now
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <a
                              href={MUSIC_SHARED_LINKS.whatsappUrl}
                              {...EXTERNAL_LINK_PROPS}
                              className="inline-flex items-center gap-1.5 rounded-full border border-[#fcf6ea]/30 bg-[#fcf6ea]/10 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#fcf6ea] transition-all duration-200 hover:-translate-y-0.5 hover:border-highlight hover:bg-highlight hover:text-[#07090f]"
                            >
                              WhatsApp Group
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          </>
                        ) : (
                          <>
                            <TransitionLink
                              href={`/events/${activeEvent.slug}`}
                              className="inline-flex items-center gap-1.5 rounded-full bg-highlight px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#07090f] shadow-[0_8px_24px_rgba(245,184,65,0.25)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#fcf6ea]"
                            >
                              View Event
                              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </TransitionLink>
                            <span className="rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-3.5 py-2 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#fcf6ea]/70">
                              Reg Announcing Soon
                            </span>
                          </>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div
                  aria-hidden="true"
                  className="relative z-10 mt-5 h-[3px] w-full overflow-hidden rounded-full bg-[#fcf6ea]/10"
                >
                  {!prefersReducedMotion && !isPaused ? (
                    <motion.div
                      key={activeEvent.id}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: CYCLE_INTERVAL_MS / 1000, ease: "linear" }}
                      className="h-full w-full origin-left rounded-full bg-highlight"
                    />
                  ) : (
                    <div className="h-full w-full origin-left scale-x-100 rounded-full bg-highlight/60" />
                  )}
                </div>
              </motion.div>
            )}
          </div>

          <div className="mt-8 border-t border-[#fcf6ea]/12 pt-6">
            <div className="mb-3.5 flex items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#fcf6ea]/60">
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3 w-3 text-highlight" aria-hidden="true" />
                {COMPETITIONS.length} Competitions · Auto Spotlight Every 3s
              </span>
              <span>On-Stage &amp; Off-Stage</span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-7">
              {COMPETITIONS.map((event, idx) => {
                const isLive = LIVE_AUDITION_SLUGS.has(event.slug);
                const isSelected = idx === activeIdx;
                return (
                  <motion.div
                    key={event.id}
                    initial={prefersReducedMotion ? undefined : { opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{
                      duration: 0.32,
                      delay: idx * 0.04,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                    onMouseEnter={() => {
                      setActiveIdx(idx);
                      setIsPaused(true);
                    }}
                    onMouseLeave={() => setIsPaused(false)}
                  >
                    <TransitionLink
                      href={`/events/${event.slug}`}
                      data-cursor="view"
                      className={cn(
                        "group flex h-full flex-col justify-between rounded-2xl border p-3.5 transition-all duration-200",
                        isSelected
                          ? "border-highlight bg-highlight/15 shadow-[0_0_24px_rgba(245,184,65,0.2)]"
                          : isLive
                            ? "border-highlight/45 bg-highlight/8 hover:border-highlight hover:bg-highlight/15"
                            : "border-[#fcf6ea]/15 bg-[#fcf6ea]/[0.04] hover:border-highlight/55 hover:bg-[#fcf6ea]/[0.09]"
                      )}
                    >
                      <div className="flex items-center justify-between gap-2 font-mono text-[10px] uppercase tracking-[0.16em]">
                        <span className={isSelected || isLive ? "font-bold text-highlight" : "text-[#fcf6ea]/50"}>
                          0{idx + 1}
                        </span>
                        {isLive ? (
                          <span className="rounded-full bg-highlight px-2 py-0.5 text-[9px] font-bold text-[#07090f]">
                            Live
                          </span>
                        ) : (
                          <ArrowUpRight
                            className={cn(
                              "h-3 w-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-highlight",
                              isSelected ? "text-highlight" : "text-[#fcf6ea]/45"
                            )}
                            aria-hidden="true"
                          />
                        )}
                      </div>

                      <div className="mt-3">
                        <p
                          className={cn(
                            "font-display text-sm font-bold uppercase leading-tight tracking-tight group-hover:text-highlight",
                            isSelected ? "text-highlight" : "text-[#fcf6ea]"
                          )}
                        >
                          {event.title}
                        </p>
                        <p className="mt-0.5 truncate font-mono text-[9px] uppercase tracking-[0.14em] text-[#fcf6ea]/60">
                          {event.category}
                        </p>
                      </div>
                    </TransitionLink>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        id="ch-06"
        className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#070910]/68 py-24 text-[#fcf6ea] sm:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image src="/gallery/4.svg" alt="" fill sizes="100vw" className="object-cover opacity-35" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910]/80 via-[#070910]/35 to-[#070910]/85" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea] md:whitespace-nowrap"
              style={{ fontSize: "clamp(2.1rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </h2>
          </div>

          <HomeSponsorMarquee />

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!min-h-[64px] !rounded-full !border-2 !border-[#fcf6ea]/45 !bg-gradient-to-r !from-accent !via-[#e04822] !to-highlight !px-11 !py-4 !text-base !font-extrabold !tracking-wide !text-[#07090f] shadow-[0_0_54px_rgba(245,184,65,0.52)] transition-transform duration-300 hover:scale-[1.04] sm:!px-14 sm:!text-lg"
            >
              Become a Sponsor
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>

            <Button
              href="/sponsors#event-sponsorship"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#090c14]/75 !px-7 !py-4 !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
            >
              Explore Event Sponsorship
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
