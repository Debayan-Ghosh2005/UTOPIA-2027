"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight, Calendar, MapPin } from "lucide-react";
import { CountdownTimer } from "@/components/hero/CountdownTimer";
import { useMotionSystem } from "@/components/motion/MotionProvider";
import { useSkin } from "@/components/skins/SkinProvider";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { useDeviceCapabilities } from "@/lib/motion";

const UniverseScene = dynamic(
  () => import("@/components/webgl/UniverseScene").then((mod) => mod.UniverseScene),
  { ssr: false }
);

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const { preloaderDone, layers } = useMotionSystem();
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion, enableWebGL, capabilityTier } =
    useDeviceCapabilities();

  useEffect(() => {
    if (!preloaderDone || !enableWebGL || !layers.webgl || capabilityTier !== "high") {
      setWebglReady(false);
      return;
    }
    const t = window.setTimeout(() => setWebglReady(true), 900);
    return () => window.clearTimeout(t);
  }, [preloaderDone, enableWebGL, layers.webgl, capabilityTier]);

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
        const nx = (e.clientX / window.innerWidth - 0.5) * 16;
        const ny = (e.clientY / window.innerHeight - 0.5) * 10;
        xTo(-nx);
        yTo(-ny);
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
      className="relative flex min-h-[100svh] flex-col justify-between overflow-x-clip bg-[#070910] pb-10 pt-[7rem] text-[#fcf6ea] sm:pb-14 lg:pt-[calc(var(--nav-height)+2rem)]"
    >
      {webglReady && <UniverseScene />}

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <Image
          src="/images/art/hero-courtyard.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-52 saturate-110 transition-opacity duration-700"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 50% 35%, rgba(12, 16, 30, 0.25) 0%, rgba(7, 9, 16, 0.72) 55%, rgba(7, 9, 16, 0.96) 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-between px-4 sm:px-8 lg:px-10">
        {/* Clean Date & Campus Map Bar */}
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

        {/* Sculptural Clean Title Only (No NOW MAKE IT / subheadline / gallery clutter) */}
        <div ref={titleGroupRef} className="my-auto py-8 sm:py-12">
          <h1
            className="mix-difference-hero hero-stagger font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em]"
            style={{ fontSize: "clamp(4rem, 14.5vw, 11.5rem)" }}
          >
            <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
            <span className="block italic text-highlight">{SITE_CONFIG.hero.headlineLines[1]}</span>
          </h1>
        </div>

        {/* Primary Sponsor & Event CTAs + Designer Architectural Countdown */}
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
    </section>
  );
}
