import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  FileText,
  MapPin,
  MessageCircle,
  Phone,
  Ticket,
  Trophy,
  Users,
} from "lucide-react";
import { RouteIntro } from "@/components/motion/RouteIntro";
import { FlightOfFeetDetail } from "@/components/sections/events/FlightOfFeetDetail";
import { LAllureDetail } from "@/components/sections/events/LAllureDetail";
import { MusicEventDetail } from "@/components/sections/events/MusicEventDetail";
import { SponsorBanner } from "@/components/sections/SponsorBanner";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { TBA } from "@/components/ui/TBA";
import {
  BAND_PERFORMANCE_DETAILS,
  EVENTS_DATA,
  OCTET_DETAILS,
} from "@/data/events";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";
import { isExternalHref } from "@/lib/utils";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return EVENTS_DATA.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) return { title: "Event Not Found" };

  return {
    title: `${event.title} (${event.subtitle})`,
    description: event.tagline,
    alternates: { canonical: `/events/${event.slug}` },
    openGraph: {
      title: `${event.title} — ${event.subtitle} | ${SITE_CONFIG.name}`,
      description: event.tagline,
      url: `${ENV.siteUrl}/events/${event.slug}`,
    },
  };
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const event = EVENTS_DATA.find((e) => e.slug === slug);
  if (!event) notFound();

  if (event.slug === "flight-of-feet") {
    return <FlightOfFeetDetail event={event} />;
  }

  if (event.slug === "l-allure") {
    return <LAllureDetail event={event} />;
  }

  if (event.slug === "octet") {
    return <MusicEventDetail event={event} details={OCTET_DETAILS} />;
  }

  if (event.slug === "band-performance") {
    return <MusicEventDetail event={event} details={BAND_PERFORMANCE_DETAILS} />;
  }

  if (event.slug === "octet") {
    return <MusicEventDetail event={event} details={OCTET_DETAILS} />;
  }

  if (event.slug === "band-performance") {
    return <MusicEventDetail event={event} details={BAND_PERFORMANCE_DETAILS} />;
  }

  return (
    <div className="bg-bg text-ink">
      <RouteIntro
        variant="diagonal-slash"
        chapterCode="03b"
        label="Stage Rulebook"
      />

      <section className="mx-auto max-w-[1360px] px-4 pb-20 pt-28 sm:px-6 sm:pt-36 lg:px-10">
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

        <div className="grid gap-10 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-7">
            <div className="relative aspect-[16/11] w-full overflow-hidden rounded-3xl border border-ink/15 bg-[#070910] shadow-elev-3">
              <Image
                src={event.image}
                alt={`${event.title} — ${event.subtitle}`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070910] via-[#070910]/35 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 text-[#fcf6ea]">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="highlight">
                    {event.category} · {event.subtitle}
                  </Badge>
                  {event.isTBA && <Badge variant="tba">Lineup TBA</Badge>}
                </div>
                <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
                  {event.title}
                </h1>
              </div>
            </div>

            <div className="space-y-3">
              <h2 className="font-display text-2xl font-bold text-ink">About This Stage</h2>
              <p className="max-w-[65ch] text-base leading-relaxed text-ink-muted">
                {event.description}
              </p>
            </div>

            {event.subEvents && event.subEvents.length > 0 && (
              <div className="space-y-5">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Tracks &amp; Official Audition Posters
                </h2>
                <div className="grid gap-6 sm:grid-cols-2">
                  {event.subEvents.map((sub) => (
                    <article
                      key={sub.id}
                      className="flex flex-col justify-between overflow-hidden rounded-3xl border border-ink/15 bg-surface-elevated shadow-elev-2"
                    >
                      <div>
                        <div className="relative aspect-square w-full overflow-hidden bg-[#161110]">
                          <Image
                            src={sub.poster}
                            alt={`${sub.title} official poster`}
                            fill
                            sizes="(max-width: 640px) 100vw, 420px"
                            className="object-cover"
                          />
                        </div>
                        <div className="space-y-2 p-5">
                          <span className="inline-block rounded-full bg-accent/12 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-accent">
                            {sub.badge}
                          </span>
                          <h3 className="font-display text-xl font-bold text-ink">
                            {sub.title}
                          </h3>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-ink-muted">
                            {sub.notes.map((note) => (
                              <li key={note}>• {note}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 border-t border-ink/10 p-5 pt-4">
                        <Button
                          href={sub.registrationUrl}
                          external
                          variant="primary"
                          size="md"
                          className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
                        >
                          {sub.registrationLabel}
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </Button>
                        <Button
                          href={sub.rulesUrl}
                          external
                          variant="outline"
                          size="sm"
                          className="w-full !rounded-full"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          {sub.rulesLabel}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Button>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}

            {event.auditionDates && event.auditionDates.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-ink">Audition Schedule</h2>
                <div className="space-y-3 rounded-3xl border border-ink/15 bg-surface-elevated p-6">
                  {event.auditionDates.map((line) => (
                    <p key={line} className="flex items-start gap-2.5 text-sm font-medium text-ink">
                      <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                      <span>{line}</span>
                    </p>
                  ))}
                  {event.auditionTime && (
                    <p className="text-xs font-mono uppercase tracking-wider text-ink-muted">
                      Time: {event.auditionTime} · Venue: {event.auditionVenue ?? event.venue}
                    </p>
                  )}
                </div>
              </div>
            )}

            <div className="space-y-4">
              <h2 className="font-display text-2xl font-bold text-ink">Rules &amp; Guidelines</h2>
              <ul className="space-y-3 rounded-3xl border border-ink/15 bg-surface-elevated p-6">
                {event.rules.map((rule) => (
                  <li key={rule} className="flex items-start gap-3 text-sm leading-relaxed text-ink-muted">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {event.coordinators && event.coordinators.length > 0 && (
              <div className="space-y-4">
                <h2 className="font-display text-2xl font-bold text-ink">
                  Contact Student Coordinators
                </h2>
                <div className="grid gap-3 sm:grid-cols-3">
                  {event.coordinators.map((coord) => (
                    <a
                      key={coord.phone}
                      href={`tel:${coord.phone.replace(/\s+/g, "")}`}
                      className="flex flex-col gap-1 rounded-2xl border border-ink/15 bg-surface-elevated p-4 transition-colors hover:border-accent"
                    >
                      <span className="font-display text-sm font-bold text-ink">
                        {coord.name}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-accent">
                        <Phone className="h-3 w-3" aria-hidden="true" />
                        {coord.phone}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {event.isTBA && (
              <TBA
                badgeText="Identity Undisclosed · Announcing Soon"
                title="Live Performance Identity Announcing Soon"
                description="Official details and performance timings for this UTOPIA 2K27 live attraction will be announced soon."
              />
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-28 space-y-6 rounded-3xl border border-ink/20 bg-[#070910] p-7 text-[#fcf6ea] shadow-elev-4">
              <div className="space-y-1 border-b border-[#fcf6ea]/15 pb-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-highlight">
                  Stage Dossier · {event.serial}
                </p>
                <p className="text-sm font-medium text-[#fcf6ea]/85">{event.subtitle}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Trophy className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Prize Pool
                  </span>
                  <span className="font-bold text-highlight">{event.prizePool}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Users className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Team Size
                  </span>
                  <span className="font-medium text-[#fcf6ea]">{event.teamSize}</span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <Calendar className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Date &amp; Time
                  </span>
                  <span className="font-medium text-[#fcf6ea]">
                    {event.dateLabel} · {event.timeLabel}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 text-[#fcf6ea]/70">
                    <MapPin className="h-4 w-4 text-highlight" aria-hidden="true" />
                    Venue
                  </span>
                  <span className="font-medium text-[#fcf6ea]">{event.venue}</span>
                </div>
              </div>

              <div className="space-y-3 border-t border-[#fcf6ea]/15 pt-5">
                {event.subEvents && event.subEvents.length > 0 ? (
                  event.subEvents.map((sub, idx) => (
                    <Button
                      key={sub.id}
                      href={sub.registrationUrl}
                      external
                      variant={idx === 0 ? "primary" : "secondary"}
                      size="lg"
                      className={
                        idx === 0
                          ? "w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
                          : "w-full !rounded-full !border !border-highlight/60 !bg-highlight/15 !text-highlight hover:!bg-highlight hover:!text-[#07090f]"
                      }
                    >
                      {sub.registrationLabel}
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  ))
                ) : event.registrationUrl === `/events/${event.slug}` ? (
                  <Button
                    href="/revealing-soon"
                    variant="outline"
                    size="md"
                    className="w-full !rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
                  >
                    Updates Announcing Soon
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : event.registrationUrl === `/events/${event.slug}` ? (
                  <Button
                    href="/revealing-soon"
                    variant="outline"
                    size="md"
                    className="w-full !rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
                  >
                    Updates Announcing Soon
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    href={event.registrationUrl}
                    external={isExternalHref(event.registrationUrl)}
                    variant="primary"
                    size="lg"
                    className="w-full !rounded-full !border-0 !bg-accent !text-[#fcf6ea] hover:!bg-highlight hover:!text-[#07090f]"
                  >
                    {event.registrationUrl === "/revealing-soon" ? "Updates Announcing Soon" : "Register"}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Button>
                )}

                {event.rulesUrl && (
                  <Button
                    href={event.rulesUrl}
                    external
                    variant="outline"
                    size="md"
                    className="w-full !rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    Official Rules &amp; Guidelines
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}

                {event.whatsappUrl && (
                  <Button
                    href={event.whatsappUrl}
                    external
                    variant="outline"
                    size="md"
                    className="w-full !rounded-full !border-emerald-400/40 !bg-emerald-500/10 !text-emerald-300 hover:!bg-emerald-400 hover:!text-[#07090f]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Join Audition WhatsApp Group
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                )}

                <Button
                  href="/schedule"
                  variant="outline"
                  size="md"
                  className="w-full !rounded-full !border-[#fcf6ea]/25 !bg-[#fcf6ea]/5 !text-[#fcf6ea] hover:!border-highlight hover:!text-highlight"
                >
                  View Full Schedule
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <SponsorBanner />
    </div>
  );
}
