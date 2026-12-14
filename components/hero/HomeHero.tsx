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

const HEADLINE_NEWS = [
  "UTOPIA 2K27 · 29 – 30 JANUARY 2027",
  "GUEST ARTIST ANNOUNCING SOON",
  "BAND & DJ ANNOUNCING SOON",
  "MCKV INSTITUTE OF ENGINEERING, LILUAH, HOWRAH",
] as const;

export function HomeHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleGroupRef = useRef<HTMLDivElement>(null);
  const [webglReady, setWebglReady] = useState(false);

  const { preloaderDone, layers } = useMotionSystem();
  const { skin } = useSkin();
  const { isDesktopPointer, prefersReducedMotion, isLowEnd, hydrated } =
    useDeviceCapabilities();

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

        {/* Sculptural Clean Title + Official Flame Crest Payoff */}
        <div
          ref={titleGroupRef}
          className="my-auto flex flex-col gap-6 py-8 sm:flex-row sm:items-center sm:justify-between sm:py-12"
        >
          <h1
            className="mix-difference-hero hero-stagger font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em]"
            style={{ fontSize: "clamp(4rem, 14.5vw, 11.5rem)" }}
          >
            <span className="block">{SITE_CONFIG.hero.headlineLines[0]}</span>
            <span className="block italic text-highlight">{SITE_CONFIG.hero.headlineLines[1]}</span>
          </h1>

          <div className="hero-stagger hidden shrink-0 items-center justify-center overflow-hidden rounded-[2rem] border border-[#FAF1E8]/20 bg-[#2E2320]/90 p-3 shadow-[0_24px_70px_rgba(228,61,37,0.28)] backdrop-blur-md lg:flex lg:h-52 lg:w-52">
            <Image
              src="/brand/official-logo.jpg"
              alt="UTOPIA 2K27 Official Approved Logo"
              width={200}
              height={200}
              priority
              className="h-full w-full rounded-[1.4rem] object-contain"
            />
          </div>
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

      {/* News-Headline Style Marquee Line Moving Left to Right */}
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
