import { Handshake } from "lucide-react";

export function SponsorPackageArtwork({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 360 210" aria-hidden="true" focusable="false" fill="none">
      <g stroke="currentColor" strokeLinecap="round" opacity=".32">
        <path d="M25 108c17-7 35-10 52-8M30 122c17-7 35-10 52-8M41 134c16-6 30-8 46-6" />
        <path d="m325 143 12 3m-17 8 8 7" />
      </g>

      {/* A pair of overlapping festival passes */}
      <path
        d="M84 50h212a9 9 0 0 1 9 9v24a12 12 0 0 0 0 24v24a9 9 0 0 1-9 9H84a9 9 0 0 1-9-9v-24a12 12 0 0 0 0-24V59a9 9 0 0 1 9-9Z"
        fill="var(--festival-ember)"
        fillOpacity=".17"
        stroke="currentColor"
        strokeOpacity=".48"
        strokeWidth="1.5"
        transform="rotate(-14 190 95)"
      />
      <g transform="rotate(8 205 115)">
        <path
          d="M88 65h226a10 10 0 0 1 10 10v27a13 13 0 0 0 0 26v27a10 10 0 0 1-10 10H88a10 10 0 0 1-10-10v-27a13 13 0 0 0 0-26V75a10 10 0 0 1 10-10Z"
          fill="var(--sp-panel)"
          stroke="currentColor"
          strokeWidth="1.7"
        />
        <path d="M91 75h155m-155 80h155" stroke="currentColor" strokeOpacity=".29" />
        <path d="M258 72v86" stroke="currentColor" strokeOpacity=".52" strokeWidth="1.5" strokeDasharray="2 5" strokeLinecap="round" />
        <circle cx="172" cy="115" r="34" fill="var(--festival-ember)" fillOpacity=".11" />
        <Handshake x="142" y="85" width="60" height="60" strokeWidth="1.5" />
        <path d="m288 97 4.8 12.2L305 114l-12.2 4.8L288 131l-4.8-12.2L271 114l12.2-4.8Z" fill="var(--festival-ember)" />
      </g>

      <path d="m63 44 3.3 8.7L75 56l-8.7 3.3L63 68l-3.3-8.7L51 56l8.7-3.3Z" fill="currentColor" opacity=".82" />
      <circle cx="96" cy="32" r="2" fill="var(--festival-ember)" />
      <circle cx="308" cy="48" r="2" fill="currentColor" />
    </svg>
  );
}
