// PREVIOUS EDITION & POTENTIAL 2027 SPONSORS MARQUEE REGISTRY
export interface HomeSponsorLogo {
  id: string;
  name: string;
  tier?: string;
  logo: string;
  href?: string;
}

export const HOME_SPONSORS: HomeSponsorLogo[] = [
  {
    id: "hs-1",
    name: "Apex Audio Labs",
    tier: "Previous Title Partner",
    logo: "/images/sponsors/sponsor-1.svg",
  },
  {
    id: "hs-2",
    name: "Nova FinTech",
    tier: "Previous Platinum Partner",
    logo: "/images/sponsors/sponsor-2.svg",
  },
  {
    id: "hs-3",
    name: "Volt Energy Co.",
    tier: "Previous Beverage Partner",
    logo: "/images/sponsors/sponsor-3.svg",
  },
  {
    id: "hs-4",
    name: "Kinetix Streetwear",
    tier: "Previous Apparel Partner",
    logo: "/images/sponsors/sponsor-4.svg",
  },
  {
    id: "hs-5",
    name: "Metro Mobility",
    tier: "Previous Travel Partner",
    logo: "/images/sponsors/sponsor-5.svg",
  },
  {
    id: "hs-6",
    name: "Pulse FM Digital",
    tier: "Previous Media Partner",
    logo: "/images/sponsors/sponsor-6.svg",
  },
];
