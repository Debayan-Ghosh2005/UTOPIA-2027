import Link from "next/link";
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileText,
  Mail,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { FACULTY_COORDINATORS, PRODUCTION_QUOTATION } from "@/data/site";
import { EXTERNAL_LINK_PROPS } from "@/lib/utils";

interface ProductionQuotationCardProps {
  onClose?: () => void;
  showDedicatedPageLink?: boolean;
}

export function ProductionQuotationCard({
  onClose,
  showDedicatedPageLink = false,
}: ProductionQuotationCardProps) {
  return (
    <div className="relative overflow-hidden rounded-[2rem] border-2 border-[#18110f] bg-[#fffaf1] p-6 text-[#18110f] shadow-[10px_10px_0_#d9381e] sm:p-8">
      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#18110f]/15 pb-5">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1b1514] px-3.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
            <FileText className="h-3.5 w-3.5" aria-hidden="true" />
            {PRODUCTION_QUOTATION.badge}
          </span>
          <h2 className="font-display text-2xl font-extrabold uppercase tracking-tight text-[#18110f] sm:text-3xl">
            {PRODUCTION_QUOTATION.title}
          </h2>
          <p className="max-w-2xl text-sm leading-relaxed text-[#18110f]/80">
            {PRODUCTION_QUOTATION.subtitle}
          </p>
        </div>

        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close production quotation dialog"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#18110f] bg-[#1b1514] text-[#fcf6ea] transition-colors hover:border-[#d9381e] hover:bg-[#d9381e]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Key Date */}
      <div className="mt-5">
        <div className="rounded-2xl border-2 border-[#18110f]/20 bg-surface p-4">
          <p className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#d9381e]">
            <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
            Last Date to Submit Quotation
          </p>
          <p className="mt-1 font-display text-lg font-extrabold text-[#18110f]">
            {PRODUCTION_QUOTATION.submissionDeadline}
          </p>
        </div>
      </div>

      {/* Primary Actions: Document + Email */}
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <a
          href={PRODUCTION_QUOTATION.documentUrl}
          {...EXTERNAL_LINK_PROPS}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-gradient-to-r from-[#d9381e] via-[#eb5e28] to-[#f5a832] px-6 py-3 font-mono text-xs font-extrabold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[4px_4px_0_#18110f] transition-transform hover:-translate-y-0.5"
        >
          <FileText className="h-4 w-4" aria-hidden="true" />
          {PRODUCTION_QUOTATION.documentLabel}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </a>

        <a
          href={`mailto:${PRODUCTION_QUOTATION.email}`}
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#18110f] bg-[#1b1514] px-5 py-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#fcf6ea] shadow-[4px_4px_0_#f5b841] transition-colors hover:bg-[#d9381e]"
        >
          <Mail className="h-4 w-4 text-[#f5b841]" aria-hidden="true" />
          Mail Us: {PRODUCTION_QUOTATION.email}
        </a>

        {showDedicatedPageLink && (
          <Link
            href="/production-quotation"
            onClick={onClose}
            className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#18110f]/30 bg-bg px-4 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-[#18110f] transition-colors hover:border-[#18110f] hover:bg-[#18110f] hover:text-[#fcf6ea]"
          >
            Full Page View
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        )}
      </div>

      {/* Instructions */}
      <div className="mt-6 rounded-2xl border-2 border-[#18110f]/15 bg-bg p-5">
        <h3 className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#d9381e]">
          Submission Instructions
        </h3>
        <ul className="mt-3 space-y-2.5">
          {PRODUCTION_QUOTATION.instructions.map((step, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#18110f]/85">
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9381e]" aria-hidden="true" />
              <span>{step}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Faculty Coordinators */}
      <div className="mt-6 rounded-2xl border-2 border-[#18110f] bg-[#1b1514] p-5 text-[#fcf6ea]">
        <p className="font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5b841]">
          Call Faculty Coordinators
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          {FACULTY_COORDINATORS.map((fc) => {
            const telHref = `tel:${fc.phone.replace(/[^\d+]/g, "")}`;
            const waHref = `https://wa.me/${fc.phone.replace(/\D/g, "")}`;
            return (
              <div
                key={fc.id}
                className="flex flex-col justify-between rounded-xl border border-[#fcf6ea]/15 bg-[#251b18] p-4"
              >
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#f5b841]">
                    {fc.role}
                  </p>
                  <p className="mt-1 font-display text-lg font-bold text-[#fcf6ea]">{fc.name}</p>
                </div>
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <a
                    href={telHref}
                    className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#d9381e] to-[#f5a832] px-3.5 py-1.5 font-mono text-[11px] font-bold text-[#fcf6ea] transition-transform hover:-translate-y-0.5"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    {fc.phone}
                  </a>
                  <a
                    href={waHref}
                    {...EXTERNAL_LINK_PROPS}
                    aria-label={`Chat with ${fc.name} on WhatsApp`}
                    className="inline-flex items-center gap-1 rounded-full border border-[#fcf6ea]/25 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.12em] text-[#fcf6ea]/85 transition-colors hover:border-[#f5b841] hover:text-[#f5b841]"
                  >
                    <MessageCircle className="h-3 w-3 text-[#f5b841]" aria-hidden="true" />
                    WhatsApp
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
