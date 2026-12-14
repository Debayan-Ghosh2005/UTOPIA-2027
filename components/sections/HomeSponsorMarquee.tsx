"use client";

import Image from "next/image";
import { ArrowUpRight, Sparkles } from "lucide-react";
import { HOME_SPONSORS, type HomeSponsorLogo } from "@/data/homeSponsors";
import { SPONSORS_PATH } from "@/data/site";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

function SponsorLogoTile({ sponsor }: { sponsor: HomeSponsorLogo }) {
  const cardBody = (
    <div className="group flex h-32 w-64 shrink-0 flex-col items-center justify-center rounded-2xl border border-[#fcf6ea]/25 bg-white px-4 py-3 shadow-[0_10px_30px_rgba(0,0,0,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:border-highlight sm:h-40 sm:w-80">
      {sponsor.logo ? (
        <>
          <div className="relative h-24 w-full sm:h-28">
            <Image
              src={sponsor.logo}
              alt={`${sponsor.name} sponsor logo`}
              fill
              sizes="320px"
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <span className="mt-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#141414]/75">
            {sponsor.name}
          </span>
        </>
      ) : (
        <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#141414]">
          {sponsor.name}
        </span>
      )}
    </div>
  );

  if (sponsor.href) {
    return (
      <a
        href={sponsor.href}
        {...EXTERNAL_LINK_PROPS}
        aria-label={sponsor.name}
        className="block focus-visible:outline-none"
      >
        {cardBody}
      </a>
    );
  }

  return cardBody;
}

export function HomeSponsorMarquee() {
  if (HOME_SPONSORS.length === 0) return null;
  const repeatedSponsors = [...HOME_SPONSORS, ...HOME_SPONSORS];

  return (
    <div className="mt-10 rounded-3xl border border-highlight/30 bg-[#0a0e1a]/85 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-md sm:py-9">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-5 sm:px-8">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-highlight/45 bg-highlight/15 px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-highlight">
          <Sparkles className="h-3 w-3" aria-hidden="true" />
          Previous Year Sponsors · Open For 2K27 Partnerships
        </span>
        <TransitionLink
          href={SPONSORS_PATH}
          className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#fcf6ea]/85 transition-colors hover:text-highlight"
        >
          Partner With UTOPIA 2K27
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </TransitionLink>
      </div>

      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[#0a0e1a] to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[#0a0e1a] to-transparent sm:w-20"
        />

        <div className="utopia-marquee-track-ltr flex items-center gap-5 px-2.5">
          <div className="flex items-center gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
          <div aria-hidden="true" className="flex items-center gap-5">
            {repeatedSponsors.map((sponsor, idx) => (
              <SponsorLogoTile key={`dup-${sponsor.id}-${idx}`} sponsor={sponsor} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
