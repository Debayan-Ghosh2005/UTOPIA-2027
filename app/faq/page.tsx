import type { Metadata } from "next";
import { HelpCircle } from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { FaqAccordion } from "@/components/sections/FaqAccordion";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Button } from "@/components/ui/Button";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Frequently asked questions about UTOPIA 2K27 dates, campus auditions, competitions, and brand sponsorships at MCKV Institute of Engineering.",
  alternates: { canonical: "/faq" },
  openGraph: {
    title: `FAQ | ${SITE_CONFIG.name}`,
    description:
      "Answers about UTOPIA 2K27 event auditions, rules, campus entry, and sponsorship tiers.",
    url: `${ENV.siteUrl}/faq`,
  },
};

export default function FaqPage() {
  return (
    <div className="bg-bg text-ink">
      <RouteIntro variant="horizon-line" chapterCode="07" label="Questions & Answers" />

      <section className="mx-auto max-w-[1100px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        <div className="mb-10 border-b border-ink/15 pb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-accent">
            <HelpCircle className="h-3.5 w-3.5" aria-hidden="true" />
            UTOPIA 2K27 · Guide &amp; Answers
          </span>
          <h1
            className="mt-4 font-display font-extrabold uppercase leading-[0.88] tracking-[-0.04em] text-ink"
            style={{ fontSize: "clamp(2.5rem, 6vw, 4.8rem)" }}
          >
            Frequently Asked Questions.
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Quick answers on dates, December C-Block auditions, event rules, and brand sponsorships for UTOPIA 2K27 at MCKV Institute of Engineering.
          </p>
        </div>

        <FaqAccordion surface="light" />

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-ink/15 bg-surface-elevated p-6 sm:p-8">
          <div>
            <p className="font-display text-xl font-bold text-ink">Still have a question?</p>
            <p className="mt-1 text-sm text-ink-muted">
              Message the student organizing desk directly or inspect audition details.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href="/contact" variant="primary" size="md">
              Contact Organizers
            </Button>
            <Button href="/events" variant="outline" size="md">
              Explore Events
            </Button>
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
