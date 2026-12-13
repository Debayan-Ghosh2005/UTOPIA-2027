"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Maximize2,
  Phone,
  Sparkles,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import {
  type EventItem,
  type EventPoster,
  FLIGHT_OF_FEET_COORDINATORS,
  FLIGHT_OF_FEET_PARTS,
  type FlightOfFeetPart,
} from "@/data/events";
import { SITE_CONFIG } from "@/data/site";
import { cn } from "@/lib/utils";

type PartSelection = "both" | "solo-duo" | "group-dance";

function PartCard({ part }: { part: FlightOfFeetPart }) {
  const isCompetitive = part.categoryType === "Competitive";

  return (
    <article
      id={part.id}
      className="flex flex-col justify-between rounded-3xl border border-ink/15 bg-surface-elevated p-6 shadow-elev-2 sm:p-8 lg:p-10"
    >
      <div className="space-y-8">
        {/* Part Header */}
        <div className="space-y-4 border-b border-ink/15 pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-accent">
              {part.partLabel} · Flight of Feet
            </span>
            <Badge
              variant={isCompetitive ? "accent" : "highlight"}
              className={
                isCompetitive
                  ? "!border-accent !bg-accent !text-[#fcf6ea]"
                  : undefined
              }
            >
              {part.categoryType}
            </Badge>
          </div>

          <h2 className="font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            {part.title}
          </h2>

          <div className="space-y-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {part.descriptionParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {part.competitionCategories && (
            <div className="pt-1">
              <p className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-ink-muted">
                Competition Categories
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {part.competitionCategories.map((cat) => (
                  <span
                    key={cat}
                    className="inline-flex items-center gap-1.5 rounded-full border border-ink/20 bg-surface px-3.5 py-1 text-xs font-semibold text-ink"
                  >
                    <Users className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Audition Schedule + Time & Venue */}
        <div className="space-y-4">
          <h3 className="font-display text-xl font-bold text-ink">Audition Schedule</h3>

          <div className="overflow-hidden rounded-2xl border border-ink/15 bg-bg">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b border-ink/15 bg-surface text-xs font-semibold uppercase tracking-wider text-ink-muted">
                  <th className="px-4 py-3">Participant Category</th>
                  <th className="px-4 py-3">Audition Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-ink/10">
                {part.auditionSchedule.map((row) => (
                  <tr key={row.category}>
                    <td className="px-4 py-3 font-medium text-ink">{row.category}</td>
                    <td className="px-4 py-3 font-semibold text-accent">{row.date}</td>
                  </tr>
                ))}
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
                <p className="text-sm font-semibold text-ink">{part.time}</p>
              </div>
            </div>
            <div className="flex items-center gap-3 rounded-2xl border border-ink/12 bg-surface px-4 py-3">
              <MapPin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-muted">
                  Venue
                </p>
                <p className="text-sm font-semibold text-ink">{part.venue}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Rules & Regulations */}
        <div className="space-y-3">
          <h3 className="font-display text-xl font-bold text-ink">Rules &amp; Regulations</h3>
          <ol className="space-y-3 rounded-2xl border border-ink/12 bg-surface p-5">
            {part.rules.map((rule, idx) => (
              <li key={rule.text} className="text-sm leading-relaxed text-ink-muted">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/12 font-mono text-[11px] font-bold text-accent">
                    {idx + 1}
                  </span>
                  <div className="space-y-2">
                    <span className="text-ink">{rule.text}</span>
                    {rule.subItems && (
                      <ul className="space-y-1.5 border-l-2 border-accent/35 pl-3 text-xs leading-relaxed text-ink-muted sm:text-sm">
                        {rule.subItems.map((sub) => (
                          <li key={sub}>{sub}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Important Information */}
        <div className="space-y-3">
          <h3 className="flex items-center gap-2 font-display text-xl font-bold text-ink">
            <Info className="h-4 w-4 text-accent" aria-hidden="true" />
            Important Information
          </h3>
          <ul className="space-y-2.5 rounded-2xl border border-ink/12 bg-bg p-5">
            {part.importantInfo.map((info) => (
              <li key={info} className="flex items-start gap-2.5 text-sm leading-relaxed text-ink-muted">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                <span>{info}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Category-Specific Registration Action */}
      <div className="mt-8 space-y-3 border-t border-ink/15 pt-6">
        {part.verifiedRegistrationUrl ? (
          <Button
            href={part.verifiedRegistrationUrl}
            external
            variant="primary"
            size="lg"
            className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
          >
            {part.registrationButtonLabel ?? "Register Now"}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        ) : (
          <div className="rounded-2xl border border-highlight/45 bg-highlight/12 px-4 py-3 text-xs leading-relaxed text-ink">
            <p className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
              Registration Link Pending Verification
            </p>
            <p className="mt-1 text-ink-muted">{part.pendingLinksNote}</p>
          </div>
        )}

        {part.verifiedRegistrationUrl && part.pendingLinksNote && (
          <p className="flex items-start gap-2 text-xs text-ink-muted">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" aria-hidden="true" />
            <span>{part.pendingLinksNote}</span>
          </p>
        )}
      </div>
    </article>
  );
}

export function FlightOfFeetDetail({ event }: { event: EventItem }) {
  const [selection, setSelection] = useState<PartSelection>("both");
  const [zoomedPoster, setZoomedPoster] = useState<EventPoster | null>(null);

  useEffect(() => {
    if (!zoomedPoster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedPoster(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [zoomedPoster]);

  const visibleParts =
    selection === "both"
      ? FLIGHT_OF_FEET_PARTS
      : FLIGHT_OF_FEET_PARTS.filter((part) => part.id === selection);

  const officialWhatsApp = SITE_CONFIG.socials.find((s) => s.label === "WhatsApp");

  return (
    <div className="bg-bg text-ink">
      <RouteIntro variant="diagonal-slash" chapterCode="03b" label="Flight of Feet" />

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

        {/* Hero Section with Both Official Posters Side by Side */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-ink/15 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-8 lg:col-span-7">
            <div>
              <div className="flex flex-wrap gap-2">
                <Badge variant="highlight">UTOPIA 2K27 · Dance Event</Badge>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  2 Distinct Categories
                </Badge>
              </div>
              <h1 className="mt-3 font-display text-4xl font-extrabold uppercase tracking-tight sm:text-5xl">
                {event.title}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#fcf6ea]/85 sm:text-base">
                {event.description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {FLIGHT_OF_FEET_PARTS.map((part) => (
                <button
                  key={part.id}
                  type="button"
                  onClick={() => setZoomedPoster(part.poster)}
                  aria-label={`View full size ${part.poster.label} audition poster`}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d] text-left transition-colors hover:border-highlight/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-highlight"
                >
                  <div className="flex items-center justify-between gap-2 border-b border-[#fcf6ea]/10 px-3.5 py-2.5">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-highlight">
                      {part.partLabel} · {part.poster.label}
                    </span>
                    <Maximize2
                      className="h-3.5 w-3.5 shrink-0 text-[#fcf6ea]/60 transition-colors group-hover:text-highlight"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative aspect-square w-full overflow-hidden bg-[#070910]">
                    <Image
                      src={part.poster.src}
                      alt={part.poster.alt}
                      fill
                      priority
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 28vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </div>
                </button>
              ))}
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
                  Two separate participation tracks with dedicated rules and selection criteria.
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                    1st &amp; 2nd Year
                  </span>
                  <span className="font-semibold text-[#fcf6ea]">18 December 2026</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                    3rd &amp; 4th Year
                  </span>
                  <span className="font-semibold text-[#fcf6ea]">21 December 2026</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Clock className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Time
                  </span>
                  <span className="font-semibold text-highlight">1:40 PM onwards</span>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <MapPin className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Venue
                  </span>
                  <span className="font-semibold text-[#fcf6ea]">C-Block, Room C-401</span>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-2.5 border-t border-[#fcf6ea]/15 pt-5">
              <a
                href="#solo-duo"
                onClick={() => setSelection("both")}
                className="flex items-center justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 px-4 py-3 text-xs font-semibold transition-colors hover:border-highlight hover:text-highlight"
              >
                <span>Part 1: Solo &amp; Duo Dance Competition</span>
                <Badge
                  variant="accent"
                  className="!border-[#fcf6ea]/30 !bg-accent !text-[#fcf6ea]"
                >
                  Competitive
                </Badge>
              </a>
              <a
                href="#group-dance"
                onClick={() => setSelection("both")}
                className="flex items-center justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#fcf6ea]/5 px-4 py-3 text-xs font-semibold transition-colors hover:border-highlight hover:text-highlight"
              >
                <span>Part 2: Group Dance Performance</span>
                <Badge variant="highlight">Non-Competitive</Badge>
              </a>
            </div>
          </div>
        </div>

        {/* Category Filter / Selector */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-b border-ink/15 pb-6">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-accent">
              Select Category View
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
              Two Distinct Dance Categories
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Flight of Feet category filter"
            className="flex flex-wrap gap-2 rounded-full border border-ink/15 bg-surface p-1.5"
          >
            {(
              [
                { id: "both", label: "Show Both Parts" },
                { id: "solo-duo", label: "Part 1: Solo & Duo (Competitive)" },
                { id: "group-dance", label: "Part 2: Group Dance (Non-Competitive)" },
              ] as const
            ).map((tab) => {
              const active = selection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelection(tab.id)}
                  className={cn(
                    "rounded-full px-4 py-2 text-xs font-semibold transition-colors",
                    active
                      ? "bg-ink text-ink-inverted"
                      : "text-ink-muted hover:text-ink"
                  )}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Distinct Category Cards */}
        <div
          className={cn(
            "mt-10 grid gap-8",
            visibleParts.length === 2 ? "lg:grid-cols-2" : "mx-auto max-w-4xl grid-cols-1"
          )}
        >
          {visibleParts.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </div>

        {/* Common Coordinator & Official Updates Section */}
        <section
          aria-labelledby="dance-coordinators-heading"
          className="mt-14 rounded-3xl border border-ink/15 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#fcf6ea]/15 pb-6">
            <div>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-highlight">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                Event Coordinators
              </span>
              <h2
                id="dance-coordinators-heading"
                className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
              >
                Flight of Feet Contact Details
              </h2>
              <p className="mt-1 text-sm text-[#fcf6ea]/75">
                Reach out to any coordinator below for audition queries, Solo &amp; Duo Dance details, or Group Dance details.
              </p>
            </div>

            {officialWhatsApp && (
              <Button
                href={officialWhatsApp.href}
                external
                variant="outline"
                size="md"
                className="!rounded-full !border-highlight/45 !bg-highlight/10 !text-highlight hover:!bg-highlight hover:!text-[#07090f]"
              >
                Official UTOPIA WhatsApp Channel
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            )}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {FLIGHT_OF_FEET_COORDINATORS.map((coordinator) => (
              <div
                key={coordinator.phone}
                className="rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d]/85 p-5"
              >
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-highlight">
                  {coordinator.yearDepartment}
                </p>
                <h3 className="mt-1.5 font-display text-xl font-bold text-[#fcf6ea]">
                  {coordinator.name}
                </h3>
                <a
                  href={`tel:${coordinator.phone.replace(/\s+/g, "")}`}
                  className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#fcf6ea]/20 bg-[#fcf6ea]/5 px-4 py-2 font-mono text-xs font-semibold text-[#fcf6ea] transition-colors hover:border-highlight hover:bg-highlight hover:text-[#07090f]"
                >
                  <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                  {coordinator.phone}
                </a>
              </div>
            ))}
          </div>

          <p className="mt-6 flex items-start gap-2 text-xs text-[#fcf6ea]/65">
            <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-highlight" aria-hidden="true" />
            <span>
              Event-specific WhatsApp updates group link is pending direct URL verification; please use the official UTOPIA 2K27 WhatsApp Channel above or contact the coordinators directly.
            </span>
          </p>
        </section>
      </section>

      <SponsorBanner />

      {zoomedPoster && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPoster.alt}
          onClick={() => setZoomedPoster(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#fcf6ea]/20 bg-[#070910] p-4 shadow-elev-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-highlight">
                {zoomedPoster.alt}
              </p>
              <button
                type="button"
                onClick={() => setZoomedPoster(null)}
                aria-label="Close full size poster preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#070910]">
              <Image
                src={zoomedPoster.src}
                alt={zoomedPoster.alt}
                fill
                sizes="(max-width: 768px) 95vw, 672px"
                className="object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
