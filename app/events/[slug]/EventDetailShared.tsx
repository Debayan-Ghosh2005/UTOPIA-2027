"use client";

import Image from "next/image";
import { useEffect } from "react";
import { AlertCircle, ArrowUpRight, Phone, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui";
import type { EventCoordinator, EventPoster } from "@/data/events";
import { SITE_CONFIG } from "@/data/site";

/**
 * Accessible full-screen poster preview modal supporting backdrop click and Escape key close.
 */
export function PosterZoomModal({
  poster,
  onClose,
}: {
  poster: EventPoster | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!poster) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [poster, onClose]);

  if (!poster) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={poster.alt}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-[#fcf6ea]/20 bg-[#070910] p-4 shadow-elev-4"
      >
        <div className="mb-3 flex items-center justify-between gap-3">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-highlight">
            {poster.alt}
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close full size poster preview"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#fcf6ea]/20 text-[#fcf6ea] transition-colors hover:border-highlight hover:text-highlight"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#070910]">
          <Image
            src={poster.src}
            alt={poster.alt}
            fill
            sizes="(max-width: 768px) 95vw, 672px"
            className="object-contain"
          />
        </div>
      </div>
    </div>
  );
}

/**
 * Shared coordinator contact card strip with clickable tel: links and WhatsApp channel CTA.
 */
export function EventCoordinatorsPanel({
  headingId,
  title,
  description,
  coordinators,
  extraNote,
}: {
  headingId: string;
  title: string;
  description: string;
  coordinators: readonly EventCoordinator[];
  extraNote?: string;
}) {
  const officialWhatsApp = SITE_CONFIG.socials.find((s) => s.label === "WhatsApp");

  return (
    <section
      aria-labelledby={headingId}
      className="mt-14 rounded-3xl border border-ink/15 bg-[#070910] p-6 text-[#fcf6ea] shadow-elev-3 sm:p-10"
    >
      <div className="flex flex-col items-center justify-between gap-4 border-b border-[#fcf6ea]/15 pb-6 text-center sm:flex-row sm:items-end sm:text-left">
        <div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-highlight">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Event Coordinators
          </span>
          <h2
            id={headingId}
            className="mt-2 font-display text-2xl font-bold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
          <p className="mt-1 text-sm text-[#fcf6ea]/75">{description}</p>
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

      <div
        className={
          coordinators.length === 2
            ? "mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2"
            : coordinators.length >= 4
              ? "mt-8 grid auto-rows-fr gap-5 sm:grid-cols-2 lg:grid-cols-4"
              : "mt-8 grid auto-rows-fr gap-5 sm:grid-cols-3"
        }
      >
        {coordinators.map((coordinator) => (
          <div
            key={coordinator.phone}
            className="flex h-full flex-col justify-between rounded-2xl border border-[#fcf6ea]/15 bg-[#0d111d]/85 p-5"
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

      {extraNote && (
        <p className="mt-6 flex items-start gap-2 text-xs text-[#fcf6ea]/65">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-highlight" aria-hidden="true" />
          <span>{extraNote}</span>
        </p>
      )}
    </section>
  );
}
