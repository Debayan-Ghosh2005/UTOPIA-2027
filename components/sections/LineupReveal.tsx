"use client";

import Image from "next/image";
import { PointerEvent as ReactPointerEvent, useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Sparkles } from "lucide-react";
import { useDeviceCapabilities } from "@/lib/motion";

gsap.registerPlugin(ScrollTrigger);

const MYSTERY_ATTRACTIONS = [
  {
    id: "day-1-attraction",
    dayLabel: "Day 01 · 29 Jan 2027",
    categoryLabel: "Guest Artist",
    title: "Artist Announcing Soon",
    subtitle: "One Guest Artist · Identity Undisclosed",
    image: "/gallery/3.svg",
    alt: "Day 01 guest artist silhouette",
    accentHex: "#E43D25",
  },
  {
    id: "day-2-attraction",
    dayLabel: "Day 02 · 30 Jan 2027",
    categoryLabel: "Band & DJ",
    title: "Band & DJ Announcing Soon",
    subtitle: "One Musical Band & One DJ · Identities Undisclosed",
    image: "/gallery/9.svg",
    alt: "Day 02 band and DJ silhouette",
    accentHex: "#f5b841",
  },
] as const;

export function LineupReveal() {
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
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          once: true,
        },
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
        {/* Clean Header — Zero All Night / Day / Flare Buttons */}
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

        {/* Two Mystery Silhouettes — Details Kept Hidden For Later Reveal */}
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
                className="object-cover object-center opacity-55 brightness-50 contrast-125 grayscale transition-transform duration-700 group-hover:scale-105"
              />
              {/* Crisp Artist Silhouette Cutout Over Real Stage Lights */}
              <svg
                aria-hidden="true"
                viewBox="0 0 200 260"
                className="pointer-events-none absolute bottom-0 left-1/2 h-[78%] w-auto -translate-x-1/2 text-[#070910] opacity-90 drop-shadow-[0_-12px_36px_rgba(245,184,65,0.28)]"
              >
                <path
                  d="M100 28c14 0 24 11 24 26s-10 26-24 26-24-11-24-26 10-26 24-26zm-48 112c6-26 24-44 48-44s42 18 48 44l14 78c2 12-5 24-17 26-10 2-19-4-22-14l-10-40h-26l-10 40c-3 10-12 16-22 14-12-2-19-14-17-26l14-78z"
                  fill="currentColor"
                />
              </svg>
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
