// PREVIOUS EDITION SPONSORS MARQUEE REGISTRY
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
    name: "JCI",
    tier: "Previous Sponsor",
    logo: "/images/sponsors/jci.png",
  },
  {
    id: "hs-2",
    name: "ZenWays Tours & Travels",
    tier: "Previous Sponsor",
    logo: "/images/sponsors/zenways.png",
  },
  {
    id: "hs-3",
    name: "HDFC Bank",
    tier: "Previous Sponsor",
    logo: "/images/sponsors/hdfc-bank.jpg",
  },
  {
    id: "hs-4",
    name: "Ardent Computech Pvt. Ltd.",
    tier: "Previous Sponsor",
    logo: "/images/sponsors/ardent.jpg",
  },
];
