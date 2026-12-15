"use client";

import Image from "next/image";
import { useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  AudioLines,
  Calendar,
  CheckCircle2,
  Clock,
  Disc3,
  FileText,
  Guitar,
  MapPin,
  Maximize2,
  MessageCircle,
  Mic2,
  Music2,
  Ticket,
  Users,
  Video,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import {
  EventCoordinatorsPanel,
  PosterZoomModal,
} from "@/components/sections/events/EventDetailShared";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  type EventItem,
  type EventPoster,
  type MusicTrackEventDetails,
} from "@/data/events";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

const EQ_BAR_HEIGHTS = [28, 62, 42, 84, 50, 92, 38, 74, 54, 88, 40, 66] as const;

/**
 * Shared standalone detail page component for OCTET (Solo Singing) and BAND PERFORMANCE.
 */
export function MusicEventDetail({
  event,
  details,
}: {
  event: EventItem;
  details: MusicTrackEventDetails;
}) {
  const [zoomedPoster, setZoomedPoster] = useState<EventPoster | null>(null);
  const isBand = details.slug === "band-performance";
  const StageIcon = isBand ? Guitar : Mic2;

  return (
    <div className="bg-bg text-ink">
      <RouteIntro
        variant="diagonal-slash"
        chapterCode="03b"
        label={details.subtitle}
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
        {/* Top Breadcrumb Bar */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-ink/15 pb-4">
          <Button href="/events" variant="ghost" size="sm">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to All Events
          </Button>
          <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase tracking-wider text-accent">
            <Ticket className="h-3.5 w-3.5" aria-hidden="true" />
            Playbill {event.serial} · {details.subtitle}
          </span>
        </div>

        {/* Hero Section: Stage Showcase + Quick Audition Overview */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="relative flex flex-col justify-between gap-6 overflow-hidden rounded-3xl border border-ink/15 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8 lg:col-span-7">
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
              <div
                className="absolute -left-20 -top-24 h-72 w-72 rounded-full opacity-35 blur-[95px]"
                style={{ background: "radial-gradient(circle, rgba(169,35,19,0.85), transparent 70%)" }}
              />
              <div
                className="absolute -bottom-24 -right-16 h-80 w-80 rounded-full opacity-30 blur-[105px]"
                style={{ background: "radial-gradient(circle, rgba(245,184,65,0.75), transparent 70%)" }}
              />
              <Disc3 className="absolute right-8 top-8 h-32 w-32 text-[#fcf6ea]/[0.05]" />
              <div className="absolute bottom-4 right-6 hidden items-end gap-1.5 opacity-20 sm:flex">
                {EQ_BAR_HEIGHTS.map((height, idx) => (
                  <span
                    key={idx}
                    className="w-1.5 rounded-full bg-gradient-to-t from-accent to-highlight"
                    style={{ height: `${height}px` }}
                  />
                ))}
              </div>
            </div>

            <div className="relative z-10">
              <div className="flex flex-wrap gap-2">
                <Badge variant="highlight">UTOPIA 2K27 · {details.subtitle}</Badge>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  {details.categoryType}
                </Badge>
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {details.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/85 sm:text-base">
                {details.intro}
              </p>
            </div>

            <div className="relative z-10 mx-auto w-full max-w-md sm:mx-0">
              <button
                type="button"
                onClick={() => setZoomedPoster(details.poster)}
                aria-label={`View full size ${details.poster.label}`}
                className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d] text-left transition-colors hover:border-highlight/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
              >
                <div className="flex items-center justify-between gap-2 border-b border-[#fcf6ea]/10 px-3.5 py-2.5">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-highlight">
                    <Music2 className="h-3 w-3" aria-hidden="true" />
                    {details.poster.label}
                  </span>
                  <Maximize2
                    className="h-3.5 w-3.5 shrink-0 text-[#fcf6ea]/60 transition-colors group-hover:text-highlight"
                    aria-hidden="true"
                  />
                </div>
                <div
                  className={
                    isBand
                      ? "relative aspect-[16/10] w-full overflow-hidden bg-[#070910]"
                      : "relative aspect-square w-full overflow-hidden bg-[#070910]"
                  }
                >
                  <Image
                    src={details.poster.src}
                    alt={details.poster.alt}
                    fill
                    priority
                    sizes="(max-width: 640px) 100vw, 448px"
                    className={
                      isBand
                        ? "object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        : "object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    }
                  />
                </div>
              </button>
            </div>
          </div>

          {/* Right Audition Overview Panel */}
          <div className="flex flex-col justify-between rounded-3xl border border-ink/20 bg-[#070910] p-7 text-[#fcf6ea] shadow-elev-4 lg:col-span-5">
            <div className="space-y-5">
              <div className="border-b border-[#fcf6ea]/15 pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-highlight">
                  UTOPIA 2K27 · Official Audition Overview
                </p>
                <p className="mt-1 text-sm text-[#fcf6ea]/80">{details.eligibility}</p>
              </div>

              {details.auditionSchedule.length > 0 ? (
                <div className="space-y-2.5">
                  {details.auditionSchedule.map((row) => (
                    <div
                      key={row.date}
                      className="rounded-2xl border border-[#fcf6ea]/12 bg-[#0d111d]/90 p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#fcf6ea]">
                          <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                          {row.date}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-highlight/35 bg-highlight/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-highlight">
                          <MapPin className="h-3 w-3" aria-hidden="true" />
                          Room {row.venue}
                        </span>
                      </div>
                      <p className="mt-2 inline-flex items-center gap-1.5 font-mono text-xs text-[#fcf6ea]/80">
                        <Clock className="h-3.5 w-3.5 text-highlight" aria-hidden="true" />
                        {row.time}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-3 rounded-2xl border border-[#fcf6ea]/12 bg-[#0d111d]/90 p-4 text-sm text-[#fcf6ea]/85">
                  <div className="flex items-center gap-2 font-semibold text-highlight">
                    <Video className="h-4 w-4 shrink-0" aria-hidden="true" />
                    Video Submission Audition (10 Minutes)
                  </div>
                  <p className="text-xs leading-relaxed text-[#fcf6ea]/75">
                    {details.submissionSummary}
                  </p>
                </div>
              )}

              <div className="flex items-start gap-2.5 rounded-2xl border border-highlight/30 bg-highlight/10 px-4 py-3 text-xs font-medium text-[#fcf6ea]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-highlight" aria-hidden="true" />
                <span>{details.mandatoryNotice}</span>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#fcf6ea]/15 pt-5">
              <a
                href={details.registrationUrl}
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
                href={details.whatsappUrl}
                {...EXTERNAL_LINK_PROPS}
                className="flex items-center justify-between rounded-2xl border border-emerald-400/35 bg-emerald-500/10 px-4 py-3 text-xs font-semibold text-emerald-200 transition-colors hover:border-emerald-300 hover:bg-emerald-500/20"
              >
                <span className="inline-flex items-center gap-1.5">
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Music Audition WhatsApp Group
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#07090f]">
                  Join Group
                </span>
              </a>

              <a
                href={details.rulesUrl}
                {...EXTERNAL_LINK_PROPS}
                className="flex items-center justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 px-4 py-3 text-xs font-semibold transition-colors hover:border-highlight hover:text-highlight"
              >
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  Rules &amp; Guidelines Document
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  Open Rules
                </Badge>
              </a>
            </div>
          </div>
        </div>

        {/* Section Divider Header */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <div>
            <p className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              <StageIcon className="h-3.5 w-3.5" aria-hidden="true" />
              {details.subtitle}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Audition Details, Rules &amp; Registration
            </h2>
          </div>

          <a
            href="#music-details-card"
            className="rounded-full border border-ink/15 bg-surface px-4 py-2 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-ink transition-colors hover:border-accent hover:text-accent"
          >
            Competitive Event
          </a>
        </div>

        {/* Warm-Paper Detail Card */}
        <div className="mx-auto mt-10 max-w-5xl">
          <article
            id="music-details-card"
            className="flex flex-col justify-between rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-2 sm:p-8 lg:p-10"
          >
            <div className="space-y-8">
              <div className="space-y-4 border-b border-ink/15 pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
                    {details.subtitle} · {details.title}
                  </span>
                  <Badge
                    variant="accent"
                    className="!border-accent !bg-accent !text-[#fcf6ea]"
                  >
                    {details.categoryType}
                  </Badge>
                </div>

                <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                  {isBand ? "Band Performance Auditions" : "Solo Singing Auditions"}
                </h2>

                <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                  {details.intro}
                </p>
              </div>

              {/* Audition Table (OCTET) or Video Format (BAND PERFORMANCE) */}
              {details.auditionSchedule.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-xl font-bold text-ink">
                      Audition Schedule
                    </h3>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-ink/15 bg-surface px-3 py-1 text-xs font-medium text-ink">
                      <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      {details.eligibility}
                    </span>
                  </div>

                  <div className="overflow-hidden rounded-2xl border border-ink/15 bg-bg">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-ink/15 bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
                          <th className="px-4 py-3">Date</th>
                          <th className="px-4 py-3">Time</th>
                          <th className="px-4 py-3">Venue</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ink/10">
                        {details.auditionSchedule.map((row) => (
                          <tr key={row.date}>
                            <td className="px-4 py-3 font-semibold text-ink">{row.date}</td>
                            <td className="px-4 py-3 font-medium text-accent">{row.time}</td>
                            <td className="px-4 py-3 font-semibold text-ink">{row.venue}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="space-y-3 rounded-2xl border border-ink/15 bg-surface p-5">
                  <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                    <Video className="h-4 w-4 text-accent" aria-hidden="true" />
                    Video Audition Format
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-muted">
                    {details.submissionSummary}
                  </p>
                </div>
              )}

              {/* Rules & Regulations */}
              <div className="space-y-3">
                <h3 className="font-display text-xl font-bold text-ink">
                  Rules &amp; Regulations
                </h3>
                <ol className="space-y-3 rounded-2xl border border-ink/12 bg-surface p-5">
                  {details.rules.map((rule, idx) => (
                    <li key={rule} className="text-sm leading-relaxed text-ink-muted">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent font-mono text-[11px] font-bold text-[#fcf6ea]">
                          {idx + 1}
                        </span>
                        <span className="text-ink">{rule}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Musical Instruments Policy */}
              <div className="space-y-3">
                <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
                  <AudioLines className="h-4 w-4 text-accent" aria-hidden="true" />
                  Musical Instruments Policy
                </h3>
                <ul className="space-y-2.5 rounded-2xl border border-ink/12 bg-bg p-5">
                  {details.instrumentNotes.map((note) => (
                    <li
                      key={note}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      />
                      <span>{note}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2.5 text-sm italic leading-relaxed text-ink">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span>{details.closingNote}</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Bottom CTAs */}
            <div className="mt-8 grid gap-3 border-t border-ink/15 pt-6 sm:grid-cols-3">
              <Button
                href={details.registrationUrl}
                external
                variant="primary"
                size="lg"
                className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
              >
                Register Now
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={details.whatsappUrl}
                external
                variant="outline"
                size="lg"
                className="w-full !rounded-full"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Group
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href={details.rulesUrl}
                external
                variant="outline"
                size="lg"
                className="w-full !rounded-full"
              >
                <FileText className="h-4 w-4" aria-hidden="true" />
                Rules &amp; Guidelines
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </article>
        </div>

        {/* Contact Coordinators */}
        <EventCoordinatorsPanel
          headingId={`${details.slug}-coordinators-heading`}
          title={`${details.title} Contact Coordinators`}
          description="Reach out to the coordinators below for audition queries, track guidelines, or WhatsApp group support."
          coordinators={details.coordinators}
        />
      </section>

      <SponsorBanner />

      <PosterZoomModal poster={zoomedPoster} onClose={() => setZoomedPoster(null)} />
    </div>
  );
}
