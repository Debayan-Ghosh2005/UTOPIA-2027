import type { Metadata } from "next";
import { ContactExperience } from "@/components/sections/ContactExperience";
import { SITE_CONFIG } from "@/data/site";
import { ENV } from "@/lib/env";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Official contact details and correspondence desk for UTOPIA 2K27 at MCKV Institute of Engineering, Liluah, Howrah.",
  alternates: { canonical: "/contact" },
  openGraph: {
    title: `Contact | ${SITE_CONFIG.name}`,
    description: "Get in touch with UTOPIA 2K27 official coordinators.",
    url: `${ENV.siteUrl}/contact`,
  },
};

export default function ContactPage() {
  return <ContactExperience />;
}
