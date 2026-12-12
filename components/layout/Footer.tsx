"use client";

import { ArrowUpRight } from "lucide-react";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { SITE_CONFIG, SPONSORS_PATH } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-[#F5F4F0]/15 bg-[#0B0B0C] py-6 text-[#F5F4F0] sm:py-8">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          {/* Clean Brand Title Only (Zero description wall below) */}
          <TransitionLink
            href="/"
            className="font-display text-xl font-extrabold tracking-[-0.03em] text-[#F5F4F0] transition-colors hover:text-highlight sm:text-2xl"
          >
            {SITE_CONFIG.name}
          </TransitionLink>

          {/* Single Compact Navigation Strip */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-[#F5F4F0]/75 sm:text-sm"
          >
            {SITE_CONFIG.navItems.map((item) => (
              <TransitionLink
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-highlight"
              >
                {item.label}
              </TransitionLink>
            ))}
          </nav>

          {/* Compact Socials + Maps + Sponsor Button */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-[#F5F4F0]/65">
              {SITE_CONFIG.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  {...EXTERNAL_LINK_PROPS}
                  className="inline-flex items-center gap-0.5 transition-colors hover:text-[#F5F4F0]"
                >
                  {social.label}
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              ))}
              <a
                href={SITE_CONFIG.mapsUrl}
                {...EXTERNAL_LINK_PROPS}
                className="inline-flex items-center gap-0.5 transition-colors hover:text-highlight"
              >
                Maps
                <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
              </a>
            </div>

            <TransitionLink
              href={SPONSORS_PATH}
              className="inline-flex items-center gap-1 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold text-[#F5F4F0] transition-colors hover:bg-highlight hover:text-[#0B0B0C]"
            >
              Become a Sponsor
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </TransitionLink>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#F5F4F0]/10 pt-4 text-[11px] text-[#F5F4F0]/55">
          <span>© 2027 {SITE_CONFIG.name}</span>
          <a
            href={`mailto:${SITE_CONFIG.contactEmail}`}
            className="transition-colors hover:text-[#F5F4F0]"
          >
            {SITE_CONFIG.contactEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
