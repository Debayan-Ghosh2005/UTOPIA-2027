"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { Logo } from "@/components/brand/Logo";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { BRAND_ASSETS } from "@/data/brand";
import { SITE_CONFIG } from "@/data/site";
import { beatClock, NAMED_EASINGS, strokeDraw, useDeviceCapabilities } from "@/lib/motion";

export function Preloader() {
  const {
    preloaderDone,
    setPreloaderDone,
    enterWithSound,
    enterWithoutSound,
  } = useMotionSystem();
  const { skin } = useSkin();
  const { tier, prefersReducedMotion, hydrated } = useDeviceCapabilities();

  const overlayRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLDivElement>(null);
  const autoLiftRef = useRef<number | null>(null);
  const hasExitedRef = useRef(false);

  const [count, setCount] = useState(0);
  const [assetsReady, setAssetsReady] = useState(false);
  const [gateInteracted, setGateInteracted] = useState(false);
  const [mountedOverlay, setMountedOverlay] = useState(true);

  const exitWithMatchCut = useCallback(
    (withSound: boolean) => {
      if (hasExitedRef.current) return;
      hasExitedRef.current = true;

      if (autoLiftRef.current) {
        window.clearTimeout(autoLiftRef.current);
      }

      if (withSound) {
        void enterWithSound();
      } else {
        enterWithoutSound();
      }

      const overlay = overlayRef.current;
      if (!overlay || prefersReducedMotion) {
        document.documentElement.style.overflow = "";
        setPreloaderDone(true);
        setMountedOverlay(false);
        return;
      }
      overlay.style.pointerEvents = "none";

      const finishOverlay = () => {
        const dur = tier === "desktop" ? 0.42 : 0.2;
        gsap.to(overlay, {
          clipPath:
            tier === "desktop"
              ? "circle(0% at 50% 48%)"
              : "inset(0% 0% 100% 0%)",
          opacity: 0,
          duration: dur,
          ease: skin.motion.easings.gsapWhip || NAMED_EASINGS.whip.gsap,
          onComplete: () => {
            document.documentElement.style.overflow = "";
            setPreloaderDone(true);
            setMountedOverlay(false);
          },
        });
      };

      const cancelBeatWait = beatClock.scheduleOnNextBeat(() => {
        finishOverlay();
      }, 2);

      window.setTimeout(() => {
        cancelBeatWait();
        finishOverlay();
      }, tier === "desktop" ? 220 : 100);
    },
    [enterWithSound, enterWithoutSound, prefersReducedMotion, setPreloaderDone, skin, tier]
  );

  useEffect(() => {
    if (!hydrated) return;
    if (preloaderDone || prefersReducedMotion) {
      setMountedOverlay(false);
      return;
    }

    const prevOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";

    const overlay = overlayRef.current;
    const progressEl = progressRef.current;
    const sealEl = sealRef.current;
    if (!overlay || !progressEl) {
      document.documentElement.style.overflow = prevOverflow;
      return;
    }

    const loadDur = tier === "desktop" ? 0.85 : 0.35;
    const strokePaths = overlay.querySelectorAll<SVGGeometryElement>(".preloader-draw");
    const drawTween = strokeDraw(strokePaths, {
      duration: loadDur * 0.85,
      stagger: 0.015,
      ease: skin.motion.easings.gsapPress,
    });

    const counter = { val: 0 };
    const tl = gsap.timeline({
      onComplete: () => {
        setCount(100);
        setAssetsReady(true);
      },
    });

    tl.to(
      counter,
      {
        val: 100,
        duration: loadDur,
        ease: skin.motion.easings.gsapSettle,
        onUpdate: () => setCount(Math.round(counter.val)),
      },
      0
    ).to(
      progressEl,
      {
        scaleX: 1,
        duration: loadDur,
        ease: skin.motion.easings.gsapSettle,
      },
      0
    );

    if (sealEl) {
      tl.from(
        sealEl,
        {
          scale: 1.18,
          rotate: -6,
          duration: 0.34,
          ease: skin.motion.easings.gsapPress,
        },
        0.1
      );
    }

    void document.fonts?.ready?.catch(() => undefined);

    return () => {
      tl.kill();
      drawTween.kill();
      document.documentElement.style.overflow = prevOverflow;
    };
  }, [hydrated, preloaderDone, prefersReducedMotion, skin, tier]);

  useEffect(() => {
    if (!assetsReady || gateInteracted || hasExitedRef.current) return;

    autoLiftRef.current = window.setTimeout(() => {
      exitWithMatchCut(false);
    }, tier === "desktop" ? 420 : 90);

    return () => {
      if (autoLiftRef.current) window.clearTimeout(autoLiftRef.current);
    };
  }, [assetsReady, gateInteracted, exitWithMatchCut, tier]);

  useEffect(() => {
    if (!mountedOverlay || preloaderDone) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        exitWithMatchCut(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [exitWithMatchCut, mountedOverlay, preloaderDone]);

  if (!mountedOverlay || preloaderDone) return null;

  const InteractiveRing = skin.motifs.InteractiveRing;

  return (
    <div
      ref={overlayRef}
      role="dialog"
      aria-modal="true"
      aria-label="Welcome to UTOPIA 2027"
      style={{ clipPath: "circle(100% at 50% 50%)" }}
      className="fixed inset-0 z-[85] flex flex-col justify-between overflow-hidden bg-[#07090f]/80 text-[#fcf6ea] backdrop-blur-sm lg:bg-[#07090f]"
    >
      {/* Monet-inspired atmospheric drifting radial spotlights (lightweight pure CSS so LCP paints immediately) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="cataract-drift absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-accent/25 mix-blend-screen blur-3xl" />
        <div
          className="cataract-drift absolute -right-20 bottom-1/4 h-96 w-96 rounded-full bg-highlight/20 mix-blend-screen blur-3xl"
          style={{ animationDelay: "-5s" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#07090f]/75 via-[#07090f]/45 to-[#07090f]/90" />
      </div>

      {/* Top Corner Wordmark & Skip */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pt-6 sm:px-10">
        <Logo variant="wordmark" surface="ink" />
        <button
          type="button"
          onClick={() => exitWithMatchCut(false)}
          className="rounded-full border border-[#fcf6ea]/25 bg-[#fcf6ea]/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#fcf6ea] backdrop-blur-md transition-colors hover:border-highlight hover:text-highlight"
        >
          Skip
        </button>
      </div>

      {/* Centered Threshold Reticle + Official Approved Flame Logo */}
      <div className="relative z-10 mx-auto flex w-full max-w-xl flex-col items-center justify-center px-6 text-center">
        <div className="relative flex h-48 w-48 items-center justify-center sm:h-60 sm:w-60">
          <div className="absolute inset-0 rounded-full border border-[#fcf6ea]/15" />
          <InteractiveRing
            className="h-full w-full text-highlight/80"
            drawClass="preloader-draw"
          />
          <div
            ref={sealRef}
            className="relative flex h-32 w-32 flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border border-[#fcf6ea]/25 bg-[#2E2320] p-1.5 shadow-[0_22px_60px_rgba(228,61,37,0.35)] sm:h-40 sm:w-40"
          >
            <Image
              src={BRAND_ASSETS.assets.officialLogoJpg}
              alt="UTOPIA 2K27 Official Approved Logo"
              width={160}
              height={160}
              priority
              className="h-full w-full rounded-[1.35rem] object-contain"
            />
          </div>
        </div>

        <p className="mt-4 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#fcf6ea] sm:text-4xl">
          {SITE_CONFIG.name}
        </p>
        <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-highlight">
          Theme: {skin.label} · {String(count).padStart(3, "0")}%
        </p>

        <div className="mt-5 h-[2px] w-full max-w-xs overflow-hidden rounded-full bg-[#fcf6ea]/15">
          <div ref={progressRef} className="h-full w-full origin-left scale-x-0 bg-highlight" />
        </div>

        <div
          onPointerEnter={() => setGateInteracted(true)}
          onFocus={() => setGateInteracted(true)}
          className="mt-6 flex min-h-[3.25rem] flex-col items-center gap-2.5 sm:flex-row sm:justify-center"
        >
          {assetsReady ? (
            <button
              type="button"
              onClick={() => exitWithMatchCut(false)}
              className="inline-flex items-center justify-center rounded-full bg-[#fcf6ea] px-7 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#07090f] shadow-[0_8px_30px_rgba(245,184,65,0.28)] transition-transform hover:-translate-y-0.5 active:scale-95"
            >
              Enter {SITE_CONFIG.name}
            </button>
          ) : (
            <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#fcf6ea]/65">
              Opening courtyard gates…
            </span>
          )}
        </div>
      </div>

      {/* Bottom Whisper Metadata */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] items-center justify-between px-6 pb-6 text-[11px] uppercase tracking-[0.18em] text-[#fcf6ea]/60 sm:px-10">
        <span>{skin.tagline}</span>
        <span className="font-mono">{count}%</span>
      </div>
    </div>
  );
}
