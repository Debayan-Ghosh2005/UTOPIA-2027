"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useMotionSystem } from "@/components/MotionSystem";
import { triggerSiteMusicStart } from "@/components/SoundController";
import { BRAND_ASSETS, SITE_CONFIG } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";

export function Preloader() {
  const { preloaderDone, setPreloaderDone } = useMotionSystem();
  const { isDesktopPointer, prefersReducedMotion, hydrated } = useDeviceCapabilities();

  const overlayRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const monoLayerRef = useRef<HTMLDivElement>(null);
  const colorLayerRef = useRef<HTMLDivElement>(null);
  const brushLineRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const hasExitedRef = useRef(false);

  const [count, setCount] = useState(0);
  const [phaseLabel, setPhaseLabel] = useState("Sketching emblem");
  const [mountedOverlay, setMountedOverlay] = useState(true);

  const exitPreloader = useCallback(() => {
    if (hasExitedRef.current) return;
    hasExitedRef.current = true;
    triggerSiteMusicStart();

    const overlay = overlayRef.current;
    if (!overlay || prefersReducedMotion || !isDesktopPointer) {
      document.documentElement.style.overflow = "";
      setPreloaderDone(true);
      setMountedOverlay(false);
      return;
    }

    overlay.style.pointerEvents = "none";
    gsap.to(overlay, {
      opacity: 0,
      scale: 1.02,
      duration: 0.42,
      ease: "power3.inOut",
      onComplete: () => {
        document.documentElement.style.overflow = "";
        setPreloaderDone(true);
        setMountedOverlay(false);
      },
    });
  }, [isDesktopPointer, prefersReducedMotion, setPreloaderDone]);

  useEffect(() => {
    if (!hydrated) return;
    if (preloaderDone || !isDesktopPointer || prefersReducedMotion) {
      setMountedOverlay(false);
      return;
    }

    const overlay = overlayRef.current;
    const svgEl = svgRef.current;
    const monoEl = monoLayerRef.current;
    const colorEl = colorLayerRef.current;
    const brushEl = brushLineRef.current;
    const barEl = progressBarRef.current;

    if (!overlay || !svgEl || !monoEl || !colorEl || !barEl) return;

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    triggerSiteMusicStart();

    const paths = Array.from(svgEl.querySelectorAll<SVGGeometryElement>(".logo-sketch-path"));
    const lengths = paths.map((p) => {
      try {
        return Math.max(p.getTotalLength(), 1);
      } catch {
        return 120;
      }
    });

    paths.forEach((p, idx) => {
      const len = lengths[idx];
      gsap.set(p, {
        strokeDasharray: len,
        strokeDashoffset: len,
        opacity: 1,
      });
    });

    gsap.set(monoEl, { opacity: 0 });
    gsap.set(colorEl, { clipPath: "inset(100% 0% 0% 0%)" });
    gsap.set(barEl, { scaleX: 0, transformOrigin: "left center" });
    if (brushEl) gsap.set(brushEl, { opacity: 0, yPercent: 0 });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        exitPreloader();
      },
    });

    // Stage 1 (0s -> 1.15s): Hand-drawn monochrome sketch of the official logo + 0% -> 100% loading bar
    tl.to(
      counter,
      {
        val: 100,
        duration: 1.15,
        ease: "power2.inOut",
        onUpdate: () => setCount(Math.round(counter.val)),
      },
      0
    )
      .to(
        barEl,
        {
          scaleX: 1,
          duration: 1.15,
          ease: "power2.inOut",
        },
        0
      )
      .to(
        paths,
        {
          strokeDashoffset: 0,
          duration: 0.92,
          stagger: 0.025,
          ease: "power2.out",
        },
        0
      )
      // Stage 2 (0.95s -> 1.25s): Sketch resolves into crisp black-and-white logo silhouette
      .add(() => setPhaseLabel("Inking black & white crest"), 0.95)
      .to(
        monoEl,
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
        },
        0.95
      )
      .to(
        svgEl,
        {
          opacity: 0.14,
          duration: 0.3,
          ease: "power2.out",
        },
        0.95
      )
      // Stage 3 (1.28s -> 2.02s): Paint sweep fills the black-and-white logo into full color
      .add(() => setPhaseLabel("Painting official colors"), 1.28)
      .to(
        colorEl,
        {
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.72,
          ease: "power3.inOut",
        },
        1.28
      );

    if (brushEl) {
      tl.fromTo(
        brushEl,
        { opacity: 0.95, top: "100%" },
        { opacity: 0, top: "0%", duration: 0.72, ease: "power3.inOut" },
        1.28
      );
    }

    // Hold briefly in full vibrant color before entering site
    tl.to({}, { duration: 0.35 });

    void document.fonts?.ready?.catch(() => undefined);

    return () => {
      tl.kill();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [exitPreloader, hydrated, isDesktopPointer, preloaderDone, prefersReducedMotion]);

  useEffect(() => {
    if (!mountedOverlay || preloaderDone || !isDesktopPointer || prefersReducedMotion) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") exitPreloader();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exitPreloader, isDesktopPointer, mountedOverlay, preloaderDone, prefersReducedMotion]);

  if (!mountedOverlay || preloaderDone || !isDesktopPointer || prefersReducedMotion) return null;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Loading ${SITE_CONFIG.name}`}
      onPointerDown={() => triggerSiteMusicStart()}
      className="fixed inset-0 z-[100] flex flex-col justify-between overflow-hidden bg-[#120d0c] text-[#fcf6ea]"
    >
      {/* Top Bar with Skip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-5 sm:px-10">
        <span className="font-mono text-[11px] font-bold uppercase tracking-[0.24em] text-[#fcf6ea]/70">
          {SITE_CONFIG.name} · MCKVIE
        </span>
        <button
          type="button"
          onClick={exitPreloader}
          className="rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#fcf6ea] transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
        >
          Skip
        </button>
      </div>

      {/* Centered Logo Canvas: Sketch -> Black & White -> Painted Full Color */}
      <div className="relative z-10 mx-auto flex flex-1 items-center justify-center px-6 py-4">
        <div className="relative aspect-[3/4] h-[min(58vh,430px)] w-auto overflow-hidden rounded-3xl border border-[#fcf6ea]/15 bg-[#1c1310] shadow-[0_30px_80px_rgba(0,0,0,0.65)]">
          {/* Layer 1: Black & White Official Logo */}
          <div ref={monoLayerRef} className="absolute inset-0 opacity-0">
            <Image
              src={BRAND_ASSETS.assets.officialLogoJpg}
              alt=""
              fill
              unoptimized
              loading="eager"
              sizes="360px"
              className="object-cover grayscale contrast-125 brightness-95"
            />
          </div>

          {/* Layer 2: Painted Full-Color Official Logo */}
          <div
            ref={colorLayerRef}
            className="absolute inset-0"
            style={{ clipPath: "inset(100% 0% 0% 0%)" }}
          >
            <Image
              src={BRAND_ASSETS.assets.officialLogoJpg}
              alt={SITE_CONFIG.name}
              fill
              unoptimized
              loading="eager"
              sizes="360px"
              className="object-cover"
            />
          </div>

          {/* Rising Paint Brush Glow Edge */}
          <div
            ref={brushLineRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 z-20 h-3 -translate-y-1/2 bg-gradient-to-r from-transparent via-[#f5b841] to-transparent opacity-0 blur-[3px]"
          />

          {/* Layer 3: Precision Vector Sketch Being Drawn in Ink/Chalk */}
          <svg
            ref={svgRef}
            viewBox="0 0 300 400"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none relative z-10 h-full w-full"
          >
            {/* Outer Flame Silhouette */}
            <path
              className="logo-sketch-path"
              d="M169 30 C142 62 118 96 108 134 C101 118 97 104 98 92 C78 112 66 138 69 162 C59 156 54 147 54 139 C44 176 50 220 75 256 C100 292 198 294 222 254 C244 218 242 178 228 156 C225 166 220 174 215 178 C219 152 213 128 197 110 C197 125 190 137 183 145 C180 105 164 68 169 30 Z"
              stroke="#fcf6ea"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Classical Top Dancer */}
            <circle
              className="logo-sketch-path"
              cx="148"
              cy="104"
              r="7.5"
              stroke="#fcf6ea"
              strokeWidth="1.8"
            />
            <path
              className="logo-sketch-path"
              d="M141 114 C128 118 117 105 123 93 M154 114 C162 126 172 137 182 142 M148 112 L146 134 L122 158 L168 161 L151 134 M133 160 L141 180 M153 161 L147 184"
              stroke="#fcf6ea"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Top Flame Music Notes */}
            <path
              className="logo-sketch-path"
              d="M126 78 C141 71 154 62 162 50 M133 77 L133 63 L143 60 L143 74 M153 69 L153 55 L161 52 L161 65"
              stroke="#fcf6ea"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Left DJ & Turntable */}
            <circle
              className="logo-sketch-path"
              cx="85"
              cy="154"
              r="6.5"
              stroke="#fcf6ea"
              strokeWidth="1.8"
            />
            <path
              className="logo-sketch-path"
              d="M78 162 L96 163 L103 177 M80 163 L69 175 M54 176 L108 188 L104 202 L50 189 Z"
              stroke="#fcf6ea"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              className="logo-sketch-path"
              cx="76"
              cy="214"
              r="11"
              stroke="#fcf6ea"
              strokeWidth="1.7"
            />

            {/* Lower-Left Leaping Contemporary Dancer */}
            <circle
              className="logo-sketch-path"
              cx="118"
              cy="191"
              r="6"
              stroke="#fcf6ea"
              strokeWidth="1.8"
            />
            <path
              className="logo-sketch-path"
              d="M114 198 C109 186 106 177 108 168 M122 199 C133 197 143 196 151 193 M116 200 L108 228 L138 232 M115 229 L136 254"
              stroke="#fcf6ea"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Right Guitarist & Vinyl */}
            <circle
              className="logo-sketch-path"
              cx="181"
              cy="163"
              r="6.5"
              stroke="#fcf6ea"
              strokeWidth="1.8"
            />
            <path
              className="logo-sketch-path"
              d="M174 173 L188 175 L191 198 M161 197 L211 174 M159 194 C156 205 166 212 177 207 C185 203 188 193 180 188 Z M172 213 L157 242 M186 212 L201 236"
              stroke="#fcf6ea"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle
              className="logo-sketch-path"
              cx="220"
              cy="214"
              r="11"
              stroke="#fcf6ea"
              strokeWidth="1.7"
            />

            {/* U T O P i A Outlined Lettering */}
            <path
              className="logo-sketch-path"
              d="M57 215 V288 Q57 316 74 316 Q91 316 91 288 V226"
              stroke="#fcf6ea"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="logo-sketch-path"
              d="M92 246 H125 M108 248 V316"
              stroke="#fcf6ea"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <rect
              className="logo-sketch-path"
              x="126"
              y="262"
              width="29"
              height="54"
              rx="10"
              stroke="#fcf6ea"
              strokeWidth="2.2"
            />
            <path
              className="logo-sketch-path"
              d="M162 316 V249 H180 Q193 249 193 266 Q193 283 180 283 H162"
              stroke="#fcf6ea"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              className="logo-sketch-path"
              d="M201 241 V244 M201 254 V316"
              stroke="#fcf6ea"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <path
              className="logo-sketch-path"
              d="M214 316 L225 224 L238 316 M218 289 H234"
              stroke="#fcf6ea"
              strokeWidth="2.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* 2 K 2 7 Bottom Typography Outline */}
            <path
              className="logo-sketch-path"
              d="M93 331 H111 L94 348 H112 M122 325 V348 M137 325 L124 337 L138 348 M146 330 H164 L147 348 H165 M174 326 H196 L181 348"
              stroke="#fcf6ea"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>

      {/* Bottom 0% -> 100% Loading Bar */}
      <div className="relative z-10 mx-auto w-full max-w-xl px-6 pb-8 sm:px-10">
        <div className="mb-2.5 flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.2em]">
          <span className="text-[#fcf6ea]/75">{phaseLabel}</span>
          <span className="font-bold text-[#f5b841] tabular-nums-strict">{count}%</span>
        </div>
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#fcf6ea]/15">
          <div
            ref={progressBarRef}
            className="h-full w-full origin-left rounded-full bg-gradient-to-r from-[#fcf6ea] via-[#d9381e] to-[#f5b841]"
          />
        </div>
      </div>
    </div>
  );
}
