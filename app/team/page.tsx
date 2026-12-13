import type { Metadata } from "next";
import { TeamDirectory } from "@/components/sections/TeamDirectory";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Official coordinators and organizing team directory for UTOPIA 2K27 at MCKV Institute of Engineering.",
  alternates: { canonical: "/team" },
  openGraph: {
    title: `Team | ${SITE_CONFIG.name}`,
    description: "Official coordinators behind UTOPIA 2K27.",
    url: `${ENV.siteUrl}/team`,
  },
};

export default function TeamPage() {
  return <TeamDirectory />;
}
