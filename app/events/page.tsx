import type { Metadata } from "next";
import { EventsExplorer } from "./EventsExplorer";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Events",
  description:
    "Explore UTOPIA 2K27 on-stage and off-stage events across Singing, Dance, Fashion Show, Live Band Performance, Non-Fire Cooking, Cosplay, and Art from Waste.",
  alternates: { canonical: "/events" },
  openGraph: {
    title: `Events | ${SITE_CONFIG.name}`,
    description:
      "Browse official UTOPIA 2K27 competitions, audition schedules, rules, and live performance attractions.",
    url: `${ENV.siteUrl}/events`,
  },
};

export default function EventsPage() {
  return <EventsExplorer />;
}
