import { EventCategory } from "@/data/events";

export type ScheduleDayId = "auditions" | "day-1" | "day-2";

export interface ScheduleSlot {
  id: string;
  day: ScheduleDayId;
  time: string;
  title: string;
  subtitle?: string;
  category: EventCategory | "Ceremony";
  venue: string;
  description: string;
  isTBA?: boolean;
  isFeatured?: boolean;
  href?: string;
}

export interface ScheduleDay {
  id: ScheduleDayId;
  label: string;
  dateLabel: string;
  subtitle: string;
}

export const SCHEDULE_DAYS: ScheduleDay[] = [
  {
    id: "auditions",
    label: "Dec Auditions",
    dateLabel: "17 – 22 Dec 2026",
    subtitle: "Official Campus Auditions at C-Block & Runway Trials",
  },
  {
    id: "day-1",
    label: "Day 01",
    dateLabel: "29 Jan 2027",
    subtitle: "MCKV Institute of Engineering, Liluah, Howrah — Opening Day & On-Stage Semis",
  },
  {
    id: "day-2",
    label: "Day 02",
    dateLabel: "30 Jan 2027",
    subtitle: "MCKV Institute of Engineering, Liluah, Howrah — Grand Finals, Artist & DJ Night",
  },
];

export const SCHEDULE_SLOTS: ScheduleSlot[] = [
  // DEC AUDITIONS
  {
    id: "aud-1",
    day: "auditions",
    time: "17 & 22 Dec",
    title: "L'ALLURE — Fashion Show Auditions",
    subtitle: "Ramp Walk & Styling Showcase",
    category: "Fashion Show",
    venue: "MCKV Institute of Engineering Campus",
    description:
      "Open for MCKVIE students. Bring comfortable ramp-walk attire, your own outfit, appropriate footwear, and accessories. Coordinators: Ritika Barui & Ayush Samanta.",
    isFeatured: true,
    href: "/events/l-allure",
  },
  {
    id: "aud-2",
    day: "auditions",
    time: "18 Dec · 1:40 PM",
    title: "Dance Auditions (1st & 2nd Year Batch)",
    subtitle: "Group Dance + Flight of Feet (Solo & Duo)",
    category: "Dance Competition",
    venue: "C-Block (Room C-401)",
    description:
      "Auditions for BTECH 1st & 2nd Year, MBA, BBA, BVOC, and MTECH (1st year). Both Group Dance and Flight of Feet Solo/Duo registrations accepted.",
    isFeatured: true,
    href: "/events/flight-of-feet",
  },
  {
    id: "aud-3",
    day: "auditions",
    time: "21 Dec · 1:40 PM",
    title: "Dance Auditions (3rd & 4th Year Batch)",
    subtitle: "Group Dance + Flight of Feet (Solo & Duo)",
    category: "Dance Competition",
    venue: "C-Block (Room C-401)",
    description:
      "Auditions for BTECH 3rd & 4th Year, MBA, BBA, BVOC, and MTECH (Final year). Choreographer & Dance Committee select Official Dance Team finalists.",
    isFeatured: true,
    href: "/events/flight-of-feet",
  },

  // DAY 01 (29 JAN 2027)
  {
    id: "d1-1",
    day: "day-1",
    time: "Morning · TBA",
    title: "Opening Ceremony & Lamp Lighting",
    subtitle: "Inauguration of UTOPIA 2K27",
    category: "Ceremony",
    venue: "Main Stage · MCKVIE Courtyard",
    description:
      "Official opening of UTOPIA 2K27 (Echoes of Euphoria) with faculty dignitaries, sponsor welcomes, and cultural processions.",
    isTBA: true,
  },
  {
    id: "d1-2",
    day: "day-1",
    time: "Afternoon · TBA",
    title: "OCTET — Vocal Singing Competition",
    subtitle: "Solo & Duet Singing Rounds",
    category: "Singing Competition",
    venue: "Main Stage · MCKVIE Campus",
    description:
      "Student vocalists perform classical, semi-classical, indie, and contemporary vocal pieces on the central stage.",
    isTBA: true,
    href: "/events/octet",
  },
  {
    id: "d1-3",
    day: "day-1",
    time: "Afternoon · TBA",
    title: "RAW AND RELISH — Non-Fire Cooking",
    subtitle: "Off-Stage Culinary Challenge",
    category: "Non-Fire Cooking",
    venue: "Academic Courtyard Pavilion",
    description:
      "Culinary teams plate inventive cold appetizers, desserts, and mocktails without any flame or heating equipment.",
    isTBA: true,
    href: "/events/raw-and-relish",
  },
  {
    id: "d1-4",
    day: "day-1",
    time: "Evening · TBA",
    title: "BAND PERFORMANCE — Campus & Pro Band Night",
    subtitle: "Battle of Bands & Evening Concert",
    category: "Live Band Performance",
    venue: "Main Stage · Floodlit Amphitheatre",
    description:
      "High-energy student rock/fusion bands followed by Day 01's headline guest band performance (identity announcing soon).",
    isFeatured: true,
    isTBA: true,
    href: "/events/band-performance",
  },

  // DAY 02 (30 JAN 2027)
  {
    id: "d2-1",
    day: "day-2",
    time: "Morning · TBA",
    title: "FANDOM FORGE & SCRAP CULTURE",
    subtitle: "Cosplay Showcase & Art from Waste",
    category: "Cosplay",
    venue: "Main Courtyard & Atrium",
    description:
      "Parallel morning creative showcases: handcrafted cosplay costumes on stage alongside sustainable sculptures built from reclaimed materials.",
    isTBA: true,
    href: "/events/fandom-forge",
  },
  {
    id: "d2-2",
    day: "day-2",
    time: "Afternoon · TBA",
    title: "DANCE · FLIGHT OF FEET & GROUP FINALS",
    subtitle: "Main Stage Choreography Finals",
    category: "Dance Competition",
    venue: "Main Stage · MCKVIE Campus",
    description:
      "Shortlisted squads, soloists, and duos from December C-401 auditions command the UTOPIA main stage.",
    isFeatured: true,
    isTBA: true,
    href: "/events/flight-of-feet",
  },
  {
    id: "d2-3",
    day: "day-2",
    time: "Dusk · TBA",
    title: "L'ALLURE — Main Stage Fashion Finale",
    subtitle: "Couture Runway Showcase",
    category: "Fashion Show",
    venue: "Main Stage · MCKVIE Campus",
    description:
      "Finalist models walk custom themed sequences under full concert lighting rigs for the L'Allure title.",
    isFeatured: true,
    isTBA: true,
    href: "/events/l-allure",
  },
  {
    id: "d2-4",
    day: "day-2",
    time: "Night · TBA",
    title: "Guest Artist & Closing DJ Night",
    subtitle: "Major Live Attractions Finale",
    category: "Live Performance",
    venue: "Main Stage · MCKVIE Campus",
    description:
      "Headlining guest singer set followed by an all-campus closing DJ finale celebrating UTOPIA 2K27.",
    isFeatured: true,
    isTBA: true,
    href: "/events/artist-performance",
  },
];
