"use client";

import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { HomeSponsorMarquee } from "@/components/sections/HomeSponsorMarquee";
import { LineupReveal } from "@/components/sections/LineupReveal";
import { Button } from "@/components/ui/Button";
import { SPONSORS_PATH } from "@/data/site";

export function HomeShowcase() {
  return (
    <div className="relative z-10 overflow-x-clip">
      {/* Major Live Attractions (Day 1 & Day 2 Silhouettes — Announcing Soon) */}
      <LineupReveal />

      {/* Single Focused Redirect Section to Events Page */}
      <section
        id="ch-04"
        className="relative border-t border-[#fcf6ea]/15 bg-[#090c14] py-20 text-[#fcf6ea] sm:py-24"
      >
        <div className="mx-auto flex max-w-[1360px] flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-10">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-highlight">
              Competitions &amp; Participation
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold uppercase tracking-[-0.03em] text-[#fcf6ea] sm:text-5xl">
              Visit Our Events
            </h2>
          </div>

          <Button
            href="/events"
            variant="primary"
            size="lg"
            magnetic
            cursorMode="view"
            className="!rounded-full !border-0 !bg-highlight !px-8 !py-4 !text-sm !font-extrabold !text-[#07090f] shadow-[0_14px_34px_rgba(245,184,65,0.28)] hover:!bg-[#fcf6ea]"
          >
            Go To Events Page
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </div>
      </section>

      {/* Previous Year Sponsors + Prominent Highlighted Become a Sponsor CTA */}
      <section
        id="ch-06"
        className="relative overflow-hidden border-t border-[#fcf6ea]/15 bg-[#070910] py-24 text-[#fcf6ea] sm:py-32"
      >
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <Image
            src="/images/art/sponsor-stage.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#070910] via-[#070910]/60 to-[#070910]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-10">
          <div className="text-center">
            <h2
              className="font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-[#fcf6ea] md:whitespace-nowrap"
              style={{ fontSize: "clamp(2.1rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </h2>
            <p
              aria-hidden="true"
              className="water-reflection-text mx-auto hidden font-display font-extrabold uppercase leading-[0.9] tracking-[-0.04em] text-highlight/80 md:block md:whitespace-nowrap"
              style={{ fontSize: "clamp(2.1rem, 5.1vw, 4.8rem)" }}
            >
              YOUR BRAND, CENTER STAGE.
            </p>
          </div>

          <HomeSponsorMarquee />

          <div className="mt-14 flex flex-wrap items-center justify-center gap-4">
            <Button
              href={SPONSORS_PATH}
              variant="primary"
              size="lg"
              magnetic
              cursorMode="magnetic"
              className="!min-h-[64px] !rounded-full !border-2 !border-[#fcf6ea]/45 !bg-gradient-to-r !from-accent !via-[#e04822] !to-highlight !px-11 !py-4 !text-base !font-extrabold !tracking-wide !text-[#07090f] shadow-[0_0_54px_rgba(245,184,65,0.52)] transition-transform duration-300 hover:scale-[1.04] sm:!px-14 sm:!text-lg"
            >
              Become a Sponsor
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </Button>

            <Button
              href="/sponsors#event-sponsorship"
              variant="outline"
              size="lg"
              className="!rounded-full !border-[#fcf6ea]/25 !bg-[#090c14]/75 !px-7 !py-4 !text-[#fcf6ea] backdrop-blur-md hover:!border-highlight hover:!text-highlight"
            >
              Explore Event Sponsorship
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
