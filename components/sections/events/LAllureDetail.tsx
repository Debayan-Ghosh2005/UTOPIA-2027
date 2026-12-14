"use client";

import Image from "next/image";
import { useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  FileText,
  Info,
  MapPin,
  Maximize2,
  Ticket,
  Users,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  EventCoordinatorsPanel,
  PosterZoomModal,
} from "@/components/sections/events/EventDetailShared";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { type EventItem, type EventPoster, L_ALLURE_DETAILS } from "@/data/events";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

/**
 * Showcase page for L'ALLURE aligned with the Flight of Feet dossier layout.
 */
export function LAllureDetail({ event }: { event: EventItem }) {
  const [zoomedPoster, setZoomedPoster] = useState<EventPoster | null>(null);

  return (
    <div className="bg-bg text-ink">
      <RouteIntro variant="diagonal-slash" chapterCode="03b" label="L'Allure" />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        {/* Top Breadcrumb Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <Button href="/events" variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Events
          </Button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            Playbill {event.serial} · {event.category}
          </span>
        </div>

        {/* Hero Section: Showcase + Official Audition Overview */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-ink/15 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="highlight">UTOPIA 2K27 · Fashion Show</Badge>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  {L_ALLURE_DETAILS.categoryType}
                </Badge>
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {L_ALLURE_DETAILS.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/85 sm:text-base">
                {L_ALLURE_DETAILS.intro}
              </p>
            </div>

            <div className="mx-auto w-full max-w-md sm:mx-0">
              <button
                type="button"
                onClick={() => setZoomedPoster(L_ALLURE_DETAILS.poster)}
                aria-label="View full size L'Allure Fashion Show Auditions official poster"
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d] text-left transition-colors hover:border-highlight/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#fcf6ea]/10 px-3.5 py-2.5">
                  <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-highlight">
                    {L_ALLURE_DETAILS.subtitle} · Official Poster
                  </span>
                  <Maximize2
                    className="h-3.5 w-3.5 shrink-0 text-[#fcf6ea]/60 transition-colors group-hover:text-highlight"
                    aria-hidden="true"
                  />
                </div>
                <div className="relative aspect-square w-full overflow-hidden bg-[#070910]">
                  <Image
                    src={L_ALLURE_DETAILS.poster.src}
                    alt={L_ALLURE_DETAILS.poster.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 448px"
                    className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Quick Audition Summary Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-ink/20 bg-[#070910] p-7 text-[#fcf6ea] shadow-elev-4 lg:col-span-5">
            <div className="space-y-5">
              <div className="border-b border-[#fcf6ea]/15 pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-highlight">
                  UTOPIA 2K27 · Official Audition Overview
                </p>
                <p className="mt-1 text-sm text-[#fcf6ea]/80">
                  {L_ALLURE_DETAILS.eligibility}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Users className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Eligibility
                  </span>
                  <span className="text-right font-semibold text-[#fcf6ea]">
                    MCKVIE Students
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Audition Date
                  </span>
                  <span className="font-semibold text-[#fcf6ea]">
                    {L_ALLURE_DETAILS.auditionInfo.date}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Clock className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Time
                  </span>
                  <span className="font-semibold text-highlight">
                    {L_ALLURE_DETAILS.auditionInfo.time}
                  </span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <MapPin className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Venue
                  </span>
                  <span className="font-semibold text-[#fcf6ea]">
                    {L_ALLURE_DETAILS.auditionInfo.venue}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#fcf6ea]/15 pt-5">
              <a
                href={L_ALLURE_DETAILS.registrationUrl}
                {...EXTERNAL_LINK_PROPS}
                className="flex items-center justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 px-4 py-3 text-xs font-semibold transition-colors hover:border-highlight hover:text-highlight"
              >
                <span className="inline-flex items-center gap-1.5">
                  Official Registration Form
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <Badge variant="highlight">Register Now</Badge>
              </a>
              <a
                href={L_ALLURE_DETAILS.rulesUrl}
                {...EXTERNAL_LINK_PROPS}
                className="flex items-center justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 px-4 py-3 text-xs font-semibold transition-colors hover:border-highlight hover:text-highlight"
              >
                <span className="inline-flex items-center gap-1.5">
                  Rules &amp; Guidelines PDF
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  Open PDF
                </Badge>
              </a>
            </div>
          </div>
        </div>

        {/* Section Divider Header matching Flight of Feet */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              Fashion Show Auditions
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Audition Schedule, Rules &amp; Registration
            </h2>
          </div>

          <a
            href="#lallure-rules-card"
            className="rounded-full border border-ink/15 bg-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Competitive Category
          </a>
        </div>

        {/* Warm Paper Detail Card matching Flight of Feet PartCard */}
        <div className="mx-auto mt-10 max-w-5xl">
          <article
            id="lallure-rules-card"
            className="flex flex-col justify-between rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-2 sm:p-8 lg:p-10"
          >
            <div className="space-y-8">
              {/* Card Header */}
              <div className="space-y-4 border-b border-ink/15 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    Fashion Show · L&apos;ALLURE
                  </span>
                  <Badge
                    variant="accent"
                    className="!border-accent !bg-accent !text-[#fcf6ea]"
                  >
                    {L_ALLURE_DETAILS.categoryType}
                  </Badge>
                </div>

                <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {L_ALLURE_DETAILS.subtitle}
                </h2>

                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {L_ALLURE_DETAILS.intro}
                </p>

                <div className="pt-1">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                    Eligibility
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface px-3.5 py-1 text-xs font-semibold text-ink">
                      <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {L_ALLURE_DETAILS.eligibility}
                    </span>
                  </div>
                </div>
              </div>

              {/* Audition Information */}
              <div className="space-y-4">
                <h3 className="font-display text-xl font-bold text-ink">
                  Audition Information
                </h3>

                <div className="overflow-hidden rounded-2xl border border-ink/15 bg-bg">
                  <table className="w-full text-left text-sm">
                    <thead>
                      <tr className="border-b border-ink/15 bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
                        <th className="px-4 py-3">Eligibility</th>
                        <th className="px-4 py-3">Audition Date</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-ink/10">
                      <tr>
                        <td className="px-4 py-3 font-medium text-ink">
                          Students of MCKV Institute of Engineering
                        </td>
                        <td className="px-4 py-3 font-semibold text-accent">
                          {L_ALLURE_DETAILS.auditionInfo.date}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center gap-3 rounded-2xl border border-ink/12 bg-surface px-4 py-3">
                    <Clock className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Time
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        {L_ALLURE_DETAILS.auditionInfo.time}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-2xl border border-ink/12 bg-surface px-4 py-3">
                    <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <div>
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                        Venue
                      </p>
                      <p className="text-sm font-semibold text-ink">
                        {L_ALLURE_DETAILS.auditionInfo.venue}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rules & Regulations */}
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-ink">
                  Rules &amp; Regulations
                </h3>
                <ol className="space-y-3 rounded-2xl border border-ink/12 bg-surface p-5">
                  {L_ALLURE_DETAILS.rules.map((rule, idx) => (
                    <li key={rule} className="text-sm leading-relaxed text-ink-muted">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 font-mono text-[11px] font-bold text-accent">
                          {idx + 1}
                        </span>
                        <span className="text-ink">{rule}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Key Highlights */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <Info className="h-4 w-4 text-accent" aria-hidden="true" />
                  Important Information
                </h3>
                <ul className="space-y-2.5 rounded-2xl border border-ink/12 bg-bg p-5">
                  <li className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{L_ALLURE_DETAILS.eligibility}</span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>
                      Shortlisted participants must attend rehearsals before the final event and join the official WhatsApp group for updates.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5 text-sm italic leading-relaxed text-ink">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{L_ALLURE_DETAILS.closingNote}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Category CTAs matching Flight of Feet */}
            <div className="mt-8 grid gap-3 border-t border-ink/15 pt-6 sm:grid-cols-2">
              <Button
                href={L_ALLURE_DETAILS.registrationUrl}
                external
                variant="primary"
                size="lg"
                className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
              >
                Register for L&apos;Allure
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={L_ALLURE_DETAILS.rulesUrl}
                external
                variant="outline"
                size="lg"
                className="w-full !rounded-full"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Rules &amp; Guidelines PDF
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>

        {/* Common Coordinator Section */}
        <EventCoordinatorsPanel
          headingId="lallure-coordinators-heading"
          title="L'Allure Contact Details"
          description="Reach out to the coordinators below for fashion show audition queries, rehearsal updates, or WhatsApp group onboarding."
          coordinators={L_ALLURE_DETAILS.coordinators}
        />
      </section>

      <SponsorBanner />

      <PosterZoomModal poster={zoomedPoster} onClose={() => setZoomedPoster(null)} />
    </div>
  );
}
