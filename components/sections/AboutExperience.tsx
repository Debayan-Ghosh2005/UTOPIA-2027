"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import { AboutActs } from "@/components/sections/AboutActs";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { ScrollReveal } from "@/components/motion/ScrollReveal";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG } from "@/data/site";
import { MOTION_TOKENS, splitReveal, useDeviceCapabilities } from "@/lib/motion";
import { cn } from "@/lib/utils";

const HERO_SLIDES = [
  {
    id: "institution",
    eyebrow: "The Institution",
    title: "About MCKVIE",
    body: "Established in 1999, MCKV Institute of Engineering (MCKVIE) is a top engineering college in West Bengal known for fostering technological learning and application. An autonomous NAAC 'A' Grade accredited institution affiliated with MAKAUT, we offer diverse B.Tech programs including Mechanical, Electrical, Computer Science, and specialized new-age courses in CSE (Data Science) and AI & Machine Learning, alongside M.Tech and MBA programs.",
    image: "/gallery/29.svg",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "philosophy",
    eyebrow: "Our Philosophy",
    title: "Holistic Growth",
    body: "Beyond core academics, MCKVIE supports holistic student growth through cultural, technical and creative platforms. Students get opportunities in events, clubs, competitions and innovation activities helping them develop leadership, teamwork and creativity skills.",
    image: "/gallery/8.svg",
    location: "MCKV Institute of Engineering · Liluah, Howrah",
  },
  {
    id: "main-event",
    eyebrow: "The Main Event",
    title: "UTOPIA 2K27",
    body: "UTOPIA 2K27 is the annual cultural program of MCKV Institute of Engineering — celebrating music, dance, art, fashion, creativity, and student talent across on-stage competitions, off-stage events, and upcoming live performances.",
    image: "/gallery/14.svg",
    location: "29–30 January 2027 · MCKVIE Campus",
  },
] as const;

const QUICK_FAQS = [
  {
    question: "Can I participate across different departments?",
    answer: "Yes, participants from different departments and academic years are allowed.",
  },
  {
    question: "What is the last date to register?",
    answer: "Please check each competition's audition schedule on the Events and Schedule pages for current cutoffs.",
  },
  {
    question: "How long will the entry gate remain open?",
    answer: "The entry gate timings will be announced by the organizers. Please arrive early to avoid any inconvenience.",
  },
  {
    question: "Can we bring our friends or family members to the event?",
    answer: "Yes, friends and family members are welcome to attend the event. However, please ensure that they also have valid tickets or registrations if required.",
  },
  {
    question: "When will the event start?",
    answer: "The event will start as per the scheduled time mentioned on the schedule page. Participants are requested to arrive at least 15–20 minutes early for smooth entry and registration.",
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
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);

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

  return (
    <div className="overflow-x-clip bg-bg">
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
      {/* 2. WARM STONE EDITORIAL INTRO ("Re-Architecture" 3-col layout)    */}
      {/* ================================================================= */}
      <section id="chronicle" className="relative z-10 bg-bg py-[7.5rem] text-[#141414] sm:py-[10.5rem]">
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

            <div className="mt-8 flex flex-wrap items-start justify-center gap-x-10 gap-y-10 sm:gap-x-16 lg:gap-x-24">
              {[
                { name: "MCKV Institute of Engineering", src: "/images/logos/mckvie.png", width: 2000, height: 1294, border: "border-[#2B4C7E]/55 hover:border-[#2B4C7E]", scale: "scale-[1.9]" },
                { name: "AICTE Approved", src: "/images/logos/aicte.png", width: 2000, height: 1294, border: "border-[#C08A1E]/60 hover:border-[#C08A1E]", scale: "scale-[1.7]" },
                { name: "NAAC Accredited", src: "/images/logos/naac.png", width: 250, height: 250, border: "border-[#A8322A]/55 hover:border-[#A8322A]", scale: "scale-[0.9]" },
              ].map((logo, idx) => (
                <div key={idx} className="flex flex-col items-center gap-2">
                  <div
                    className={cn(
                      "flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-2 bg-surface-elevated shadow-[0_10px_30px_rgba(20,20,20,0.12)] ring-1 ring-[#141414]/10 transition-colors duration-300",
                      logo.border
                    )}
                  >
                    <Image
                      src={logo.src}
                      alt={logo.name}
                      width={logo.width}
                      height={logo.height}
                      className={cn("h-full w-full object-contain", logo.scale)}
                    />
                  </div>
                  <p className="max-w-[10rem] text-center font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-accent">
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
              <p>
                Across the two days, the program brings together four on-stage competitions — Octet (singing), Flight of Feet (dance), L&apos;Allure (fashion show) and the live band performance — and three off-stage competitions, Raw and Relish (non-fire cooking), Fandom Forge (cosplay) and Scrap Culture (art from waste), alongside three live performances.
              </p>
            </div>

            <div className="md:col-span-3">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#141414]/70">
                Festival facts
              </p>
              <div className="mt-4">
                {[
                  { label: "When", value: SITE_CONFIG.dateLabel },
                  { label: "Where", value: SITE_CONFIG.venueShort },
                  { label: "Hosted by", value: SITE_CONFIG.hostInstitute },
                  { label: "Reach us", value: SITE_CONFIG.contactEmail },
                ].map((fact) => (
                  <div key={fact.label} className="border-t border-[#141414]/15 py-3 first:border-t-0 first:pt-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">{fact.label}</p>
                    <p className="mt-1 break-all text-sm font-medium text-[#141414]">{fact.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </ScrollReveal>
      </section>

      {/* ================================================================= */}
      {/* 3. 3D ROTATING 3-VIDEO STAGE (Noon / Dusk / Night Dummy Videos)   */}
      {/* ================================================================= */}
      <div id="acts-stage">
        <AboutActs />
      </div>

      {/* ================================================================= */}
      {/* 4. FULL-VIEWPORT HERO SLIDESHOW (PDA-style split lockup + tagline) */}
      {/* ================================================================= */}
      <div
        ref={heroWrapperRef}
        className={cn(
          "relative bg-bg",
          prefersReducedMotion ? "h-auto" : "h-[155svh]"
        )}
      >
        <section
          className={cn(
            "flex h-[100svh] w-full flex-col justify-between overflow-hidden bg-bg text-[#F5F4F0] [@media(min-height:640px)]:min-h-[640px]",
            prefersReducedMotion ? "relative" : "sticky top-0"
          )}
        >
          <motion.div
            style={prefersReducedMotion ? undefined : { clipPath: heroClipPath }}
            className="relative flex h-full w-full flex-col overflow-hidden bg-[#0B0B0C] will-change-[clip-path]"
          >
            {/* Top spacer for floating transparent navbar */}
            <div className="relative z-10 h-14 shrink-0 sm:h-20" />

            {/* Heading band: UTOPIA · 2027 · Culture & Sound */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto w-full max-w-[1400px] shrink-0 px-4 sm:px-8 lg:px-12"
            >
              <h2 className="grid grid-cols-2 items-center gap-4 text-xs font-medium tracking-[0.14em] text-[#F5F4F0]/90 sm:grid-cols-4 sm:text-sm">
                <span>UTOPIA</span>
                <span className="text-right sm:text-center">2027</span>
                <span className="hidden text-center sm:block">Culture &amp; Sound</span>
                <span className="hidden text-right sm:block">Annual Cultural Program</span>
              </h2>
            </motion.div>

            {/* Split lockup: media left, copy right */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { opacity: heroContentOpacity, scale: heroContentScale }
              }
              className="relative z-10 mx-auto flex w-full max-w-[1400px] flex-1 items-center px-4 py-4 sm:px-8 sm:py-8 lg:px-12"
            >
              <div className="grid w-full grid-cols-1 items-center gap-4 sm:gap-8 lg:grid-cols-12 lg:gap-14">
                {/* Left media */}
                <div className="lg:col-span-6">
                  <motion.div
                    style={prefersReducedMotion ? undefined : { scale: heroMediaScale }}
                    className="relative aspect-[16/10] max-h-[24svh] w-full overflow-hidden rounded-sm bg-[#161618] will-change-transform sm:max-h-none lg:aspect-[4/3] lg:max-h-[56svh]"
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
                        <p className="mt-4 max-w-xl whitespace-pre-line text-sm leading-relaxed text-[#F5F4F0]/75 sm:mt-5 sm:text-base lg:leading-[1.65]">
                          {currentSlide.body}
                        </p>
                      ) : null}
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
      {/* 5. QUICK FAQs                                                      */}
      {/* ================================================================= */}
      <section
        aria-labelledby="quick-faqs-heading"
        className="border-t border-[#141414]/15 bg-bg py-[7.5rem] text-[#141414] sm:py-[10.5rem]"
      >
        <div className="mx-auto w-full max-w-3xl px-4 sm:px-8">
          <ScrollReveal>
            <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
              Before you arrive
            </p>
            <h2
              id="quick-faqs-heading"
              className="font-display text-4xl font-bold tracking-[-0.03em] sm:text-6xl"
            >
              Quick{" "}
              <span className="bg-gradient-to-r from-accent to-highlight bg-clip-text text-transparent">
                FAQs
              </span>
            </h2>
            <div className="mt-12 divide-y divide-[#141414]/15 border-y border-[#141414]/15">
              {QUICK_FAQS.map((faq, idx) => {
                const open = openFaqIdx === idx;
                const panelId = `quick-faq-panel-${idx}`;
                const buttonId = `quick-faq-button-${idx}`;
                return (
                  <div key={faq.question}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={open}
                        aria-controls={panelId}
                        onClick={() => setOpenFaqIdx(open ? null : idx)}
                        className="group flex w-full items-center justify-between gap-3 py-6 text-left sm:gap-4"
                      >
                        <span className="flex items-baseline gap-2.5 sm:gap-4">
                          <span
                            className={cn(
                              "font-mono text-[11px] transition-colors",
                              open ? "text-accent" : "text-[#141414]/45 group-hover:text-accent"
                            )}
                          >
                            0{idx + 1}
                          </span>
                          <span
                            className={cn(
                              "font-display text-base font-semibold tracking-tight transition-colors sm:text-xl",
                              open ? "text-accent" : "text-[#141414] group-hover:text-accent"
                            )}
                          >
                            {faq.question}
                          </span>
                        </span>
                        <span
                          className={cn(
                            "inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                            open
                              ? "rotate-45 border-accent bg-accent text-accent-ink"
                              : "border-[#141414]/30 text-[#141414] group-hover:border-accent group-hover:text-accent"
                          )}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </button>
                    </h3>
                    {prefersReducedMotion ? (
                      open ? (
                        <div id={panelId} role="region" aria-labelledby={buttonId}>
                          <p className="max-w-3xl pb-6 pl-7 text-sm leading-relaxed text-[#141414]/75 sm:pl-9 sm:text-base">
                            {faq.answer}
                          </p>
                        </div>
                      ) : null
                    ) : (
                      <AnimatePresence initial={false}>
                        {open ? (
                          <motion.div
                            id={panelId}
                            role="region"
                            aria-labelledby={buttonId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35, ease: MOTION_TOKENS.easings.enter }}
                            className="overflow-hidden"
                          >
                            <p className="max-w-3xl pb-6 pl-7 text-sm leading-relaxed text-[#141414]/75 sm:pl-9 sm:text-base">
                              {faq.answer}
                            </p>
                          </motion.div>
                        ) : null}
                      </AnimatePresence>
                    )}
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 8. FAQ SECTION ON ABOUT PAGE                                      */}
      {/* ================================================================= */}
      <section className="border-t border-[#141414]/15 bg-bg py-20 text-[#141414] sm:py-24">
        <div className="mx-auto max-w-[1180px] px-4 sm:px-8 lg:px-12">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
                Answers &amp; Guide
              </p>
              <h2 className="mt-1 font-display text-4xl font-bold tracking-[-0.03em] sm:text-5xl">
                Frequently Asked Questions
              </h2>
            </div>
            <TransitionLink
              href="/faq"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-[#141414] transition-colors hover:text-accent"
            >
              View full FAQ page
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </TransitionLink>
          </div>
          <FaqAccordion surface="light" />
        </div>
      </section>
    </div>
  );
}
