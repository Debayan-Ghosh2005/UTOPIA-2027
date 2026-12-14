"use client";

import { useEffect, useRef, useState } from "react";
import { useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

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
      {/* Split-flap card */}
      <div
        className={cn(
          "relative h-[68px] w-[66px] overflow-hidden rounded-xl border sm:h-[86px] sm:w-[82px] sm:rounded-2xl",
          isDark
            ? "border-[#fcf6ea]/18 bg-[#18191e] shadow-[0_16px_34px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.12)]"
            : "border-ink/20 bg-[#1c1d22] shadow-elev-3"
        )}
        style={{ perspective: "720px" }}
      >
        {/* Static Top Half (New Value) */}
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#2c2e35] to-[#1e2026]">
          <div className="absolute inset-x-0 top-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#f2f1ed]")}>{flipState.current}</span>
          </div>
        </div>

        {/* Static Bottom Half (Previous value while top flap falls, then current when settled) */}
        <div className="relative h-1/2 w-full overflow-hidden bg-gradient-to-b from-[#131418] to-[#23252c]">
          <div className="absolute inset-x-0 bottom-0 flex h-[200%] items-center justify-center">
            <span className={cn(digitClass, "text-[#e4e3df]")}>
              {flipState.flipping ? flipState.previous : flipState.current}
            </span>
          </div>
        </div>

        {/* Animated Falling Top Flap (Old Value -> 0deg to -90deg) */}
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

        {/* Animated Unfolding Bottom Flap (New Value -> 90deg to 0deg) */}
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

        {/* Mechanical Center Split Hinge + Subtle Side Notches */}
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

      {/* Amber/Gold Unit Label */}
      <span className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.2em] text-highlight sm:text-[10px]">
        {label}
      </span>
    </div>
  );
}

export function CountdownTimer({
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
