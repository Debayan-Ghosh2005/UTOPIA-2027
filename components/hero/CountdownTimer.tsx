"use client";

import { useEffect, useState } from "react";
import { useBeatClock } from "@/lib/motion";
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

export function CountdownTimer({
  targetISO,
  surface = "paper",
}: {
  targetISO: string;
  surface?: "paper" | "nocturne";
}) {
  const beatSnapshot = useBeatClock("accent");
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
    { label: "Days", value: timeLeft ? String(timeLeft.days).padStart(2, "0") : "--" },
    { label: "Hrs", value: timeLeft ? String(timeLeft.hours).padStart(2, "0") : "--" },
    { label: "Min", value: timeLeft ? String(timeLeft.minutes).padStart(2, "0") : "--" },
    { label: "Sec", value: timeLeft ? String(timeLeft.seconds).padStart(2, "0") : "--" },
  ];

  const isDark = surface === "nocturne";

  return (
    <div
      aria-label="Countdown to UTOPIA 2K27"
      className={cn(
        "relative overflow-hidden rounded-[1.5rem] border p-3.5 backdrop-blur-2xl transition-colors duration-300 sm:px-6 sm:py-4",
        isDark
          ? "border-[#fcf6ea]/15 bg-[#090c14]/88 shadow-[0_24px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.08)]"
          : "border-ink/15 bg-surface-elevated shadow-elev-3"
      )}
    >
      {/* Top Designer Clock Hairline Status */}
      <div
        className={cn(
          "mb-3 flex items-center justify-between gap-4 border-b pb-2",
          isDark ? "border-[#fcf6ea]/10" : "border-ink/10"
        )}
      >
        <span
          className={cn(
            "inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.24em]",
            isDark ? "text-[#fcf6ea]/65" : "text-ink-muted"
          )}
        >
          <span
            className={cn(
              "h-1.5 w-1.5 rounded-full transition-transform duration-200",
              beatSnapshot.isSam && !beatSnapshot.degraded
                ? "scale-125 bg-accent shadow-[0_0_10px_#d9381e]"
                : "bg-highlight shadow-[0_0_8px_#f5b841]"
            )}
          />
          29 – 30 Jan 2027
        </span>
        <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-highlight">
          MCKVIE
        </span>
      </div>

      {/* Monolithic Editorial Tabular Numerals Divided by Thin Architectural Hairlines */}
      <div
        className={cn(
          "grid grid-cols-4 divide-x",
          isDark ? "divide-[#fcf6ea]/10" : "divide-ink/10"
        )}
      >
        {units.map((unit, idx) => (
          <div
            key={unit.label}
            className="flex flex-col items-center justify-center px-2.5 py-1 text-center sm:px-5"
          >
            <span
              className={cn(
                "font-display text-3xl font-extrabold leading-none tracking-[-0.04em] tabular-nums-strict sm:text-5xl",
                idx === 0
                  ? isDark
                    ? "text-highlight"
                    : "text-accent"
                  : isDark
                    ? "text-[#fcf6ea]"
                    : "text-ink",
                idx === 3 && beatSnapshot.isAccent && !beatSnapshot.degraded && "opacity-90"
              )}
            >
              {unit.value}
            </span>
            <span
              className={cn(
                "mt-2 font-mono text-[9px] font-semibold uppercase tracking-[0.22em]",
                isDark ? "text-[#fcf6ea]/55" : "text-ink-muted"
              )}
            >
              {unit.label}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
