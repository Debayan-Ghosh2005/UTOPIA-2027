"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { useMotionSystem, useSkin } from "@/components/MotionSystem";
import { Button } from "@/components/ui";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const UniverseScene = dynamic(
  () => import("./UniverseScene").then((mod) => mod.UniverseScene),
  { ssr: false }
);

const HEADLINE_NEWS = [
  "UTOPIA 2K27 · 29 – 30 JANUARY 2027",
  "GUEST ARTIST ANNOUNCING SOON",
  "BAND & DJ ANNOUNCING SOON",
  "MCKV INSTITUTE OF ENGINEERING, LILUAH, HOWRAH",
] as const;

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

function computeTimeLeft(targetMs: number): TimeLeft {
  const diff = Math.max(0, targetMs - Date.now());
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function FlipCard({
  value,
  label,
  isDark,
  reduceMotion,
}: {
  value: string;
  label: string;
  isDark: boolean;
  reduceMotion: boolean;
}) {
  const prevRef = useRef(value);
  const [flipState, setFlipState] = useState<{
    current: string;
    previous: string;
    tick: number;
    flipping: boolean;
  }>({
    current: value,
    previous: value,
    tick: 0,
    flipping: false,
  });

  useEffect(() => {
    if (value !== prevRef.current) {
      const previous = prevRef.current;
      prevRef.current = value;
      setFlipState((s) => ({
        current: value,
        previous,
        tick: s.tick + 1,
        flipping: !reduceMotion,
      }));
    }
  }, [value, reduceMotion]);

  useEffect(() => {
    if (!flipState.flipping) return;
    const t = window.setTimeout(() => {
      setFlipState((s) => ({ ...s, flipping: false }));
    }, 500);
    return () => window.clearTimeout(t);
  }, [flipState.flipping, flipState.tick]);

  const digitClass =
    "font-display text-[2.1rem] font-extrabold leading-none tracking-[-0.03em] tabular-nums-strict select-none sm:text-[2.85rem]";

  return (
    <div className="flex flex-col items-center">
      <div
        className={cn(
          "relative h-[68px] w-[66px] overflow-hidden rounded-xl border sm:h-[86px] sm:w-[82px] sm:rounded-2xl",
          isDark
            ? "border-[#fcf6ea]/18 bg-[#18191e] shadow-[0_16px_34px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.12)]"
            : "border-ink/20 bg-[#1c1d22] shadow-elev-3"
        )}
        style={{ perspective: "720px" }}
      >
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#2c2e35] to-[#1e2026]">
          <div className="absolute inset-x-0 top-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#f2f1ed]")}>{flipState.current}</span>
          </div>
        </div>
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#131418] to-[#23252c]">
          <div className="absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#e4e3df]")}>
              {flipState.flipping ? flipState.previous : flipState.current}
            </span>
          </div>
        </div>
        {flipState.flipping && (
          <div
            key={`top-${flipState.tick}`}
            aria-hidden="true"
            className="flip-flap-top pointer-events-none absolute inset-x-0 top-0 z-10 h-1/2 overflow-hidden bg-gradient-to-b from-[#2c2e35] to-[#1e2026]"
          >
            <div className="absolute inset-x-0 top-0 flex h-[200%] items-center justify-center">
              <span className={cn(digitClass, "text-[#f2f1ed]")}>{flipState.previous}</span>
            </div>
          </div>
        )}
        {flipState.flipping && (
          <div
            key={`bot-${flipState.tick}`}
            aria-hidden="true"
            className="flip-flap-bottom pointer-events-none absolute inset-x-0 bottom-0 z-20 h-1/2 overflow-hidden bg-gradient-to-b from-[#131418] to-[#23252c] shadow-[inset_0_4px_10px_rgba(0,0,0,0.45)]"
          >
            <div className="absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center">
              <span className={cn(digitClass, "text-[#e4e3df]")}>{flipState.current}</span>
            </div>
          </div>
        )}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 z-30 h-[2px] -translate-y-1/2 bg-[#07080c] shadow-[0_1px_0_rgba(255,255,255,0.08)]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-0.5 top-1/2 z-30 h-2.5 w-1 -translate-y-1/2 rounded-r-sm bg-[#090a0e]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-0.5 top-1/2 z-30 h-2.5 w-1 -translate-y-1/2 rounded-l-sm bg-[#090a0e]"
        />
      </div>
      <span className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-highlight sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

function CountdownTimer({
  targetISO,
  surface = "paper",
}: {
  targetISO: string;
  surface?: "paper" | "nocturne";
}) {
  const { prefersReducedMotion } = useDeviceCapabilities();
  const targetMs = new Date(targetISO).getTime();
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);

  useEffect(() => {
    setTimeLeft(computeTimeLeft(targetMs));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(targetMs));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [targetMs]);

  const units = [
    { label: "DAYS", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "HOURS", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "MINUTES", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "SECONDS", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  const isDark = surface === "nocturne";

  return (
    <div
      aria-label="Countdown to UTOPIA 2K27"
      className={cn(
        "relative rounded-2xl border p-3.5 backdrop-blur-xl sm:px-5 sm:py-4",
        isDark
          ? "border-[#fcf6ea]/12 bg-[#0a0c12]/80 shadow-[0_24px_60px_rgba(0,0,0,0.65)]"
          : "border-ink/15 bg-[#121318] shadow-elev-3"
      )}
    >
      <div className="mb-3 flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 font-mono text-[10px] font-bold uppercase tracking-[0.24em] text-[#fcf6ea]/85">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-highlight shadow-[0_0_8px_#f5b841]" />
          COMING SOON
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-highlight">
          29 – 30 JAN 2027
        </span>
      </div>

      <div className="flex items-start justify-center gap-2.5 sm:gap-3.5">
        {units.map((unit) => (
          <FlipCard
            key={unit.label}
            value={unit.value}
            label={unit.label}
            isDark={isDark}
            reduceMotion={prefersReducedMotion}
          />
        ))}
      </div>
    </div>
  );
}

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const { preloaderDone, layers } = useMotionSystem();
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion, isLowEnd, hydrated } = useDeviceCapabilities();

  useEffect(() => {
    if (!preloaderDone || !hydrated || prefersReducedMotion || isLowEnd || !layers.webgl) {
      setWebglReady(false);
      return;
    }
    const t = window.setTimeout(() => setWebglReady(true), 150);
    return () => window.clearTimeout(t);
  }, [preloaderDone, hydrated, prefersReducedMotion, isLowEnd, layers.webgl]);

  useEffect(() => {
    if (!preloaderDone || prefersReducedMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const cleanups: Array<() => void> = [];
    const ctx = gsap.context(() => {
      gsap.from(".hero-stagger", {
        y: 14,
        duration: 0.5,
        stagger: 0.06,
        ease: skin.motion.easings.gsapSettle,
        clearProps: "transform",
      });
    }, section);

    if (isDesktopPointer && layers.parallax && titleGroupRef.current) {
      const xTo = gsap.quickTo(titleGroupRef.current, "x", { duration: 0.7, ease: "power3.out" });
      const yTo = gsap.quickTo(titleGroupRef.current, "y", { duration: 0.7, ease: "power3.out" });
      const onMove = (e: PointerEvent) => {
        if (e.pointerType !== "mouse") return;
        xTo(-((e.clientX / window.innerWidth - 0.5) * 16));
        yTo(-((e.clientY / window.innerHeight - 0.5) * 10));
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      cleanups.push(() => window.removeEventListener("pointermove", onMove));
    }

    return () => {
      ctx.revert();
      cleanups.forEach((fn) => fn());
    };
  }, [preloaderDone, prefersReducedMotion, isDesktopPointer, layers.parallax, skin]);

  return (
    <section
      id="ch-01"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#070910] pt-[7rem] text-[#fcf6ea] lg:pt-[calc(var(--nav-height)+2rem)]"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/gallery/2.svg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-35 saturate-110 transition-opacity duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(12, 16, 30, 0.16) 0%, rgba(7, 9, 16, 0.52) 58%, rgba(7, 9, 16, 0.84) 100%)",
          }}
        />
      </div>

      {webglReady && <UniverseScene />}

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-10">
        <div className="hero-stagger flex flex-wrap items-center justify-between gap-3 border-b border-[#fcf6ea]/15 pb-4 text-[11px] uppercase tracking-[0.2em] text-[#fcf6ea]/75">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/50 bg-highlight/15 px-3 py-1 font-mono font-semibold text-highlight">
            <Calendar className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
            {SITE_CONFIG.dateLabel}
          </span>
          <a
            href={SITE_CONFIG.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-mono transition-colors hover:text-highlight"
          >
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            {SITE_CONFIG.venueShort}
          </a>
        </div>

        <div ref={titleGroupRef} className="my-auto py-8 sm:py-12">
          <h1
            className="mix-difference-hero hero-stagger font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em]"
            style={{ fontSize: "clamp(4rem, 14.5vw, 11.5rem)" }}
          >
            <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
            <span className="block italic text-highlight">{SITE_CONFIG.hero.headlineLines[1]}</span>
          </h1>
        </div>

        <div className="hero-stagger flex flex-col gap-6 border-t border-[#fcf6ea]/15 pt-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="flex flex-wrap items-center gap-3.5">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!rounded-full !border-0 !bg-gradient-to-r !from-accent !to-highlight !px-8 !py-4 !text-sm !font-extrabold !text-[#07090f] shadow-[0_14px_38px_rgba(245,184,65,0.4)] hover:scale-[1.03]"
            >
              {SITE_CONFIG.hero.primaryCta}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Button>

            <Button
              href="/events"
              variant="outline"
              size="lg"
              magnetic
              cursorMode="view"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#0d111d]/75 !px-7 !py-4 !text-sm !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
            >
              Explore Events
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>

          {SITE_CONFIG.tentativeDateISO ? (
            <CountdownTimer targetISO={SITE_CONFIG.tentativeDateISO} surface="nocturne" />
          ) : null}
        </div>
      </div>

      <div className="relative z-10 mt-8 overflow-hidden border-y border-[#07090f]/20 bg-highlight py-2.5 text-[#07090f]">
        <div className="utopia-marquee-track-ltr flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-extrabold uppercase tracking-[0.22em]">
          <div className="flex items-center gap-8 pr-8">
            {[...HEADLINE_NEWS, ...HEADLINE_NEWS].map((item, idx) => (
              <span key={`news-a-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span aria-hidden="true">✦</span>
              </span>
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-8 pr-8">
            {[...HEADLINE_NEWS, ...HEADLINE_NEWS].map((item, idx) => (
              <span key={`news-b-${idx}`} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span>✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
