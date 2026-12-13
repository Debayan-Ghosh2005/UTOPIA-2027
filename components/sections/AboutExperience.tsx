"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, MapPin } from "lucide-react";
import { AboutActs } from "@/components/sections/AboutActs";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG } from "@/data/site";
import { MOTION_TOKENS, splitReveal, useDeviceCapabilities } from "@/lib/motion";
import { cn, EXTERNAL_LINK_PROPS } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "institution",
    eyebrow: "The Institution",
    title: "About MCKVIE",
    body: "Established in 1999, MCKV Institute of Engineering (MCKVIE) is a top engineering college in West Bengal known for fostering technological learning and application. An autonomous NAAC 'A' Grade accredited institution affiliated with MAKAUT, we offer diverse B.Tech programs including Mechanical, Electrical, Computer Science, and specialized new-age courses in CSE (Data Science) and AI & Machine Learning, alongside M.Tech and MBA programs.",
    image: "/images/art/hero-courtyard.jpg",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "philosophy",
    eyebrow: "Our Philosophy",
    title: "Holistic Growth",
    body: "Beyond core academics, MCKVIE supports holistic student growth through cultural, technical and creative platforms. Students get opportunities in events, clubs, competitions and innovation activities helping them develop leadership, teamwork and creativity skills.",
    image: "/images/art/gallery-crowd.jpg",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "main-event",
    eyebrow: "The Main Event",
    title: "UTOPIA 2K27",
    body: "UTOPIA is the annual cultural fest of MCKVIE — a celebration of talent, creativity and innovation. From music, dance, drama and fashion shows to gaming competitions and celebrity performances, UTOPIA creates an energetic and memorable experience for everyone.\n\nTwo days where tradition and innovation collide.",
    image: "/images/art/dance-nritya.jpg",
    location: "29–30 January 2027 · MCKVIE Campus",
  },
] as const;

const FEATURED_STAGES = [
  {
    id: "flight",
    title: "Flight of Feet",
    tag: "DANCE COMPETITION",
    location: "Main Stage",
    image: "/images/art/dance-nritya.jpg",
    href: "/events/flight-of-feet",
  },
  {
    id: "octet",
    title: "Octet",
    tag: "SINGING COMPETITION",
    location: "Auditorium",
    image: "/images/art/baithak-dusk.jpg",
    href: "/events/octet",
  },
  {
    id: "lallure",
    title: "L'Allure",
    tag: "FASHION SHOW",
    location: "Main Stage",
    image: "/images/art/fashion-vastra.jpg",
    href: "/events/l-allure",
  },
  {
    id: "band",
    title: "Live Band Performance",
    tag: "LIVE MUSIC",
    location: "Open-Air Amphitheatre",
    image: "/images/art/music-alaap.jpg",
    href: "/events/band-performance",
  },
  {
    id: "raw-and-relish",
    title: "Raw and Relish",
    tag: "NON-FIRE COOKING",
    location: "MCKV Institute of Engineering, Liluah, Howrah",
    image: "/images/art/gallery-craft.jpg",
    href: "/events/raw-and-relish",
  },
] as const;

const VOICES = [
  {
    id: "voice-1",
    quote:
      "Every winter UTOPIA transforms concrete steps into a living amphitheatre. Walking out with visiting college crews cheering in unison is a feeling our performers carry long after graduation.",
    author: "Cultural Contingent Lead",
    org: "Inter-College Dance Collective",
  },
  {
    id: "voice-2",
    quote:
      "The transition from golden-hour acoustic baithaks to midnight main-stage sets gives sponsors and audiences genuine connection—far beyond banners on a wall.",
    author: "Partnerships Director",
    org: "Previous Brand Coalition",
  },
  {
    id: "voice-3",
    quote:
      "Rigour in production, warmth in hospitality, and unmistakable student craft. UTOPIA sets the bar for winter campus culture across the city.",
    author: "Program Core Committee",
    org: "MCKV Institute of Engineering",
  },
] as const;

const EDITORIAL_STORIES = [
  {
    id: "story-1",
    category: "STAGE",
    title: "Music, Dance & Live Band Energy",
    meta: "UTOPIA 2K27 · On-Stage Competitions",
    image: "/images/art/gallery-craft.jpg",
    href: "/events",
  },
  {
    id: "story-2",
    category: "FASHION",
    title: "L'Allure: Style, Creativity & Confidence",
    meta: "UTOPIA 2K27 · Fashion Show",
    image: "/images/art/fashion-vastra.jpg",
    href: "/events",
  },
  {
    id: "story-3",
    category: "THEATRE",
    title: "Chalk-Ring Street Theatre in the Packed Quad",
    meta: "2 min read · Open-Air Stages",
    image: "/images/art/gallery-theatre.jpg",
    href: "/schedule",
  },
] as const;

export function AboutExperience() {
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const heroWrapperRef = useRef<HTMLDivElement>(null);
  const introVideoRef = useRef<HTMLDivElement>(null);
  const { prefersReducedMotion } = useDeviceCapabilities();

  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroWrapperRef,
    offset: ["start start", "end start"],
  });

  const heroClipPath = useTransform(
    heroScrollProgress,
    [0, 0.16, 0.34, 0.48],
    [
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(12% 0%, 88% 0%, 50% 92%, 50% 92%)",
      "polygon(34% 18%, 66% 18%, 50% 68%, 50% 68%)",
      "polygon(50% 44%, 50% 44%, 50% 44%, 50% 44%)",
    ]
  );
  const heroMediaScale = useTransform(heroScrollProgress, [0, 0.48], [1, 1.24]);
  const heroContentOpacity = useTransform(heroScrollProgress, [0, 0.24], [1, 0]);
  const heroContentScale = useTransform(heroScrollProgress, [0, 0.28], [1, 0.92]);

  const { scrollYProgress: introVideoScrollProgress } = useScroll({
    target: introVideoRef,
    offset: ["start start", "end start"],
  });

  const introClipPath = useTransform(
    introVideoScrollProgress,
    [0, 0.16, 0.34, 0.48],
    [
      "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)",
      "polygon(12% 0%, 88% 0%, 50% 92%, 50% 92%)",
      "polygon(34% 18%, 66% 18%, 50% 68%, 50% 68%)",
      "polygon(50% 44%, 50% 44%, 50% 44%, 50% 44%)",
    ]
  );

  const [slideIdx, setSlideIdx] = useState(0);
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [voiceIdx, setVoiceIdx] = useState(0);

  // Auto-advance hero slideshow like pda.archi
  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion || !headlineRef.current) return;
    const split = splitReveal(headlineRef.current, { duration: 0.85, stagger: 0.045 });
    return () => {
      split?.revert();
    };
  }, [prefersReducedMotion]);

  const currentSlide = HERO_SLIDES[slideIdx];
  const currentStage = FEATURED_STAGES[activeStageIdx];
  const currentVoice = VOICES[voiceIdx];

  return (
    <div className="overflow-x-clip">
      <RouteIntro variant="focus-pull" chapterCode="01b" label="Living Chronicle" />

      {/* ================================================================= */}
      {/* 1. INTRO VIDEO SECTION (full-width background video)            */}
      {/* ================================================================= */}
      <div
        ref={introVideoRef}
        className={cn(
          "relative bg-[#0B0B0C]",
          prefersReducedMotion ? "h-auto" : "h-[155svh]"
        )}
      >
        <section
          className={cn(
            "h-[100svh] w-full overflow-hidden bg-[#0B0B0C]",
            prefersReducedMotion ? "relative" : "sticky top-0"
          )}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { clipPath: introClipPath }}
            className="relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            <video
              src="/videos/intro.mp4"
              poster="/videos/intro-poster.jpg"
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
              muted
              loop
              playsInline
              autoPlay
              aria-hidden="true"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(180deg, rgba(11,11,12,0) 0%, rgba(11,11,12,0.75) 100%)",
              }}
            />
          </motion.div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* 2. FULL-VIEWPORT HERO SLIDESHOW (PDA-style split lockup + tagline) */}
      {/* ================================================================= */}
      <div
        ref={heroWrapperRef}
        className={cn(
          "relative bg-[#EBEAE6]",
          prefersReducedMotion ? "h-auto" : "h-[155svh]"
        )}
      >
        <section
          className={cn(
            "flex h-[100svh] min-h-[640px] w-full flex-col justify-between overflow-hidden bg-[#EBEAE6] text-[#F5F4F0]",
            prefersReducedMotion ? "relative" : "sticky top-0"
          )}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { clipPath: heroClipPath }}
            className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            {/* Top spacer for floating transparent navbar */}
            <div className="relative z-10 h-20 shrink-0" />

            {/* Center Wide-Tracked Horizontal Split Band ("Partners & Dalous Architecture" style) */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto w-full max-w-[1400px] shrink-0 px-4 sm:px-8 lg:px-12"
            >
              <div className="grid grid-cols-2 items-center gap-4 text-xs font-medium tracking-[0.14em] text-[#F5F4F0]/90 sm:grid-cols-4 sm:text-sm">
                <span>UTOPIA</span>
                <span className="text-right sm:text-center">2027</span>
                <span className="hidden text-center sm:block">Culture &amp; Sound</span>
                <span className="hidden text-right sm:block">Annual Cultural Program</span>
              </div>
            </motion.div>

            {/* Split lockup: media left, copy right */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center px-4 py-6 sm:px-8 sm:py-8 lg:px-12"
            >
              <div className="grid w-full grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Left media */}
                <div className="lg:col-span-6">
                  <motion.div
                    style={prefersReducedMotion ? undefined : { scale: heroMediaScale }}
                    className="relative aspect-[16/10] max-h-[30svh] w-full overflow-hidden rounded-sm bg-[#161618] will-change-transform sm:max-h-none lg:aspect-[4/3] lg:max-h-[56svh]"
                  >
                    <AnimatePresence mode="sync">
                      <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={currentSlide.image}
                          alt={currentSlide.title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 50vw"
                          className="object-cover"
                        />
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              "linear-gradient(180deg, rgba(11,11,12,0.10) 0%, rgba(11,11,12,0.42) 100%)",
                          }}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>
                </div>

                {/* Right copy */}
                <div className="lg:col-span-6">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentSlide.id}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.45, ease: MOTION_TOKENS.easings.enter }}
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-highlight sm:text-[11px]">
                        {currentSlide.eyebrow}
                      </p>
                      <h2 className="mt-3 font-display text-2xl font-bold leading-[1.06] tracking-[-0.02em] text-[#F5F4F0] sm:text-4xl lg:text-5xl">
                        {currentSlide.title}
                      </h2>
                      {currentSlide.body ? (
                        <p className="mt-5 max-w-xl whitespace-pre-line text-sm leading-relaxed text-[#F5F4F0]/75 sm:text-base lg:leading-[1.65]">
                          {currentSlide.body}
                        </p>
                      ) : null}
                      <a
                        href="#chronicle"
                        className="mt-6 inline-flex items-center gap-2 text-sm font-medium tracking-wide text-[#F5F4F0]/90 transition-colors hover:text-highlight"
                      >
                        <span
                          className="inline-block h-1.5 w-1.5 rounded-full bg-[#F5F4F0]"
                          aria-hidden="true"
                        />
                        Discover
                      </a>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>

            {/* Bottom Bar: slide selectors + location */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] shrink-0 items-center justify-between gap-4 px-4 pb-8 sm:px-8 sm:pb-10 lg:px-12"
            >
              <div className="flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setSlideIdx(idx)}
                    aria-label={`Show slide ${idx + 1}: ${slide.title}`}
                    aria-pressed={idx === slideIdx}
                    className={cn(
                      "flex items-center gap-2 rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-[0.16em] transition-all",
                      idx === slideIdx
                        ? "border-[#F5F4F0] bg-[#F5F4F0] text-[#0B0B0C]"
                        : "border-[#F5F4F0]/30 bg-[#0B0B0C]/40 text-[#F5F4F0]/75 hover:border-[#F5F4F0]/70"
                    )}
                  >
                    <span>0{idx + 1}</span>
                  </button>
                ))}
              </div>

              <span className="hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#F5F4F0]/70 sm:inline">
                {currentSlide.location}
              </span>
            </motion.div>
          </motion.div>
        </section>
      </div>

      {/* ================================================================= */}
      {/* 3. WARM STONE EDITORIAL INTRO ("Re-Architecture" 3-col layout)    */}
      {/* ================================================================= */}
      <section id="chronicle" className="relative z-10 bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <ScrollReveal className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <h1
            ref={headlineRef}
            className="max-w-6xl font-display font-bold leading-[0.98] tracking-[-0.04em] text-[#141414]"
            style={{ fontSize: "clamp(2.25rem, 5.1vw, 4.75rem)" }}
          >
            {SITE_CONFIG.name}, the annual cultural program of MCKV Institute of Engineering uniting campuses across two electric winter days.
          </h1>

          <div className="mt-20 border-t border-[#141414]/15 pt-12" id="institutional-logos">
            <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
                  Presented by MCKV Institute of Engineering
                </p>
                <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-[#141414] sm:text-2xl">
                  Institutional Backing &amp; Festival Organizers
                </h3>
              </div>
              <p className="max-w-md text-xs leading-relaxed text-[#141414]/70">
                Hosted under the aegis of MCKV Institute of Engineering, Liluah, Howrah, with academic approvals and cultural heritage.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { name: "MCKV Institute of Engineering", src: "/images/logos/mckvie.png" },
                { name: "AICTE Approved", src: "/images/logos/aicte.png" },
                { name: "NAAC Accredited", src: "/images/logos/naac.png" },
              ].map((logo, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-surface-elevated">
                    <img
                      src={logo.src}
                      alt={logo.name}
                      className="max-h-24 max-w-full object-contain"
                    />
                  </div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-accent font-semibold">
                    {logo.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 grid gap-10 border-t border-[#141414]/15 pt-10 md:grid-cols-12">
            <div className="md:col-span-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141414]/70">
                {SITE_CONFIG.about.eyebrow}
              </p>
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#141414]/80 sm:text-base md:col-span-6">
              <p>{SITE_CONFIG.about.body}</p>
              <p>
                Our conviction: an annual cultural program holds a rhythm of its own—built from morning processions, hand-painted banners, dusk performances, and floodlit stage showcases.
              </p>
              <div className="pt-2">
                <a
                  href="#acts-stage"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  Explore the 3 acts below
                </a>
              </div>
            </div>
          </div>

        </ScrollReveal>
      </section>

      {/* ================================================================= */}
      {/* 4. 3D ROTATING 3-VIDEO STAGE (Noon / Dusk / Night Dummy Videos)   */}
      {/* ================================================================= */}
      <div id="acts-stage">
        <AboutActs />
      </div>

      {/* ================================================================= */}
      {/* 5. HAIRLINE INTERACTIVE SHOWCASE LIST ("Featured Projects" style) */}
      {/* ================================================================= */}
      <section className="bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="mb-10 flex items-end justify-between border-b border-[#141414]/15 pb-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#141414]/65">
                Featured Stages &amp; Chapters
              </p>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#141414]/55">
                0{activeStageIdx + 1} / 0{FEATURED_STAGES.length}
              </span>
            </div>
          </ScrollReveal>

          <div className="grid items-start gap-12 lg:grid-cols-12">
            {/* Left Hairline Interactive Rows */}
            <div className="lg:col-span-7">
              <ul className="divide-y divide-[#141414]/15 border-b border-[#141414]/15">
                {FEATURED_STAGES.map((stage, idx) => {
                  const active = idx === activeStageIdx;
                  return (
                    <li key={stage.id}>
                      <TransitionLink
                        href={stage.href}
                        onMouseEnter={() => setActiveStageIdx(idx)}
                        onFocus={() => setActiveStageIdx(idx)}
                        data-cursor="view"
                        className="group flex flex-wrap items-center justify-between gap-3 py-6 transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <span
                            className={cn(
                              "font-mono text-[11px] transition-colors",
                              active ? "text-accent" : "text-[#141414]/45"
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-2xl font-semibold tracking-tight transition-transform duration-300 sm:text-3xl",
                              active ? "translate-x-2 text-[#141414]" : "text-[#141414]/75"
                            )}
                          >
                            {stage.title}
                          </span>
                        </div>

                        <div className="flex items-center gap-4 sm:gap-8">
                          <span className="rounded-full border border-[#141414]/20 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414]/70">
                            {stage.tag}
                          </span>
                          <span className="w-28 text-right text-xs text-[#141414]/70 sm:text-sm">
                            {stage.location}
                          </span>
                        </div>
                      </TransitionLink>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8">
                <TransitionLink
                  href="/events"
                  className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
                >
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  All events &amp; competitions
                </TransitionLink>
              </div>
            </div>

            {/* Right Sticky Editorial Preview Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm bg-[#141414]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentStage.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4, ease: MOTION_TOKENS.easings.enter }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={currentStage.image}
                      alt={currentStage.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 6. WARM STONE TESTIMONIALS SLIDER ("01 — 03  Prev / Next")        */}
      {/* ================================================================= */}
      <section className="bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="max-w-xs text-sm leading-relaxed text-[#141414]/80 sm:text-base">
                Visiting student collectives, cultural mentors, and brand partners return every winter to turn the campus into a shared live stage.
              </p>
            </div>

            <div className="lg:col-span-8">
              <div className="flex items-center justify-between border-b border-[#141414]/15 pb-4 font-mono text-xs uppercase tracking-[0.16em]">
                <span>
                  0{voiceIdx + 1} — 0{VOICES.length}
                </span>
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() =>
                      setVoiceIdx((prev) => (prev - 1 + VOICES.length) % VOICES.length)
                    }
                    className="text-[#141414]/65 transition-colors hover:text-[#141414]"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() => setVoiceIdx((prev) => (prev + 1) % VOICES.length)}
                    className="text-[#141414] transition-colors hover:text-accent"
                  >
                    Next
                  </button>
                </div>
              </div>

              <div className="pt-8">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentVoice.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.3, ease: MOTION_TOKENS.easings.enter }}
                    className="space-y-8"
                  >
                    <blockquote
                      className="font-display font-semibold leading-[1.12] tracking-[-0.025em] text-[#141414]"
                      style={{ fontSize: "clamp(1.5rem, 3vw, 2.5rem)" }}
                    >
                      “{currentVoice.quote}”
                    </blockquote>

                    <div>
                      <p className="text-sm font-semibold text-[#141414]">
                        {currentVoice.author}
                      </p>
                      <p className="text-xs text-[#141414]/65">{currentVoice.org}</p>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 7. EDITORIAL HIGHLIGHTS GRID ("Our news" style) + TBA             */}
      {/* ================================================================= */}
      <section className="border-t border-[#141414]/15 bg-[#EBEAE6] py-20 text-[#141414] sm:py-28">
        <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl">
              Program Notes
            </h2>
            <TransitionLink
              href="/gallery"
              className="group inline-flex items-center gap-3 text-sm font-medium text-[#141414] transition-colors hover:text-accent"
            >
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#141414]/35 transition-transform group-hover:translate-x-0.5 group-hover:border-[#141414]">
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </span>
              Open full gallery
            </TransitionLink>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {EDITORIAL_STORIES.map((story) => (
              <TransitionLink
                key={story.id}
                href={story.href}
                data-cursor="view"
                className="group block space-y-4"
              >
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[#141414]">
                  <Image
                    src={story.image}
                    alt={story.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-enter group-hover:scale-105"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="inline-block rounded-full border border-[#141414]/25 px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-[#141414]/75">
                    {story.category}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-tight text-[#141414] transition-colors group-hover:text-accent">
                    {story.title}
                  </h3>
                  <p className="text-xs text-[#141414]/65">{story.meta}</p>
                </div>
              </TransitionLink>
            ))}
          </div>

          {/* Main Event Three Live Performances + Venue Directions Card */}
          <div className="mt-16 grid gap-6 lg:grid-cols-12">
            <div className="grid gap-4 rounded-sm border border-[#141414]/15 bg-[#F5F4F0] p-6 sm:grid-cols-3 lg:col-span-8">
              {SITE_CONFIG.headliners.map((artist) => (
                <div key={artist.night} className="space-y-2 border-l-2 border-accent pl-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-accent">
                    {artist.night} · {artist.time}
                  </p>
                  <h3 className="font-display text-xl font-bold text-[#141414]">
                    {artist.artist}
                  </h3>
                  <p className="text-xs font-medium text-[#141414]/75">{artist.genre}</p>
                  <p className="text-xs text-[#141414]/60">{artist.stage}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col justify-between gap-4 rounded-sm border border-[#141414]/20 bg-[#0B0B0C] p-6 text-[#F5F4F0] lg:col-span-4">
              <div className="space-y-2">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-highlight">
                  Campus Venue
                </p>
                <p className="font-display text-lg font-bold">{SITE_CONFIG.hostInstitute}</p>
                <p className="text-xs leading-relaxed text-[#F5F4F0]/75">
                  {SITE_CONFIG.venueAddress}
                </p>
              </div>
              <a
                href={SITE_CONFIG.mapsUrl}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F5F4F0] px-4 py-2.5 text-xs font-semibold text-[#0B0B0C] transition-colors hover:bg-highlight"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                Open Campus on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
