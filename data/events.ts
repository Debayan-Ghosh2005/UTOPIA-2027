export type EventCategory =
  | "Singing Competition"
  | "Dance Competition"
  | "Fashion Show"
  | "Live Band Performance"
  | "Non-Fire Cooking"
  | "Cosplay"
  | "Art from Waste"
  | "Live Performance";

export type EventDayTrack = "day-1" | "day-2" | "offstage";

export interface EventSubTrack {
  id: string;
  title: string;
  badge: string;
  poster: string;
  registrationLabel: string;
  registrationUrl: string;
  rulesLabel: string;
  rulesUrl: string;
  whatsappUrl?: string;
  notes: string[];
}

export interface EventCoordinator {
  name: string;
  phone: string;
}

export interface EventItem {
  id: string;
  slug: string;
  serial: string;
  title: string;
  /** Plain-language subtitle kept visible on every card and detail view */
  subtitle: string;
  category: EventCategory;
  /** Track grouping for On-Stage, Live Performances, and Off-Stage */
  dayTrack: EventDayTrack;
  tagline: string;
  description: string;
  rules: string[];
  prizePool: string;
  teamSize: string;
  dateLabel: string;
  timeLabel: string;
  venue: string;
  registrationUrl: string;
  rulesUrl?: string;
  whatsappUrl?: string;
  auditionDates?: string[];
  auditionTime?: string;
  auditionVenue?: string;
  coordinators?: EventCoordinator[];
  subEvents?: EventSubTrack[];
  featured: boolean;
  image: string;
  isTBA?: boolean;
}

export const EVENT_CATEGORIES: Array<"All" | EventCategory> = [
  "All",
  "Singing Competition",
  "Dance Competition",
  "Fashion Show",
  "Live Band Performance",
  "Non-Fire Cooking",
  "Cosplay",
  "Art from Waste",
  "Live Performance",
];

export const EVENTS_DATA: EventItem[] = [
  // ======================== ON-STAGE EVENTS (4 COMPETITIONS) ========================
  {
    id: "ev-on-1",
    slug: "octet",
    serial: "#01",
    title: "OCTET",
    subtitle: "Singing Competition",
    category: "Singing Competition",
    dayTrack: "day-1",
    tagline: "A platform for talented singers to showcase their vocal abilities and musical creativity.",
    description:
      "A platform for talented singers to showcase their vocal abilities and musical creativity.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/gallery/12.svg",
  },
  {
    id: "ev-on-2",
    slug: "flight-of-feet",
    serial: "#02",
    title: "DANCE · FLIGHT OF FEET",
    subtitle: "Group, Solo & Duo Dance Auditions",
    category: "Dance Competition",
    dayTrack: "day-1",
    tagline:
      "One unified Dance stage for both Group Dance Squads and Flight of Feet (Solo & Duo) — bring your rhythm, chemistry, and choreography to UTOPIA 2K27.",
    description:
      "The Dance Committee of UTOPIA 2K27 invites enthusiastic dancers across MCKVIE to audition for both the Group Dance Performance and Flight of Feet (Solo & Duo). Participation is considered strictly after successful registration through the respective official form. Selected performers may also be chosen by the choreographer and Dance Committee for the Official Dance Team.",
    rules: [
      "Participation will only be considered after successful registration through the attached official form (Group Dance or Solo & Duo).",
      "BTECH 1st & 2nd Year, MBA, BBA, BVOC, MTECH (1st year) Auditions: 18th December · 1:40 PM onwards at C-Block (Room C-401).",
      "BTECH 3rd & 4th Year, MBA, BBA, BVOC, MTECH (Final year) Auditions: 21st December · 1:40 PM onwards at C-Block (Room C-401).",
      "The choreographer may select talented participants from the competition for the Official Dance Team based on skills, performance, and potential.",
      "The choreographer and the Dance Committee will make final selections.",
    ],
    prizePool: "Main Stage Selection",
    teamSize: "Solo, Duo & Group Squads",
    dateLabel: "18th & 21st December Auditions",
    timeLabel: "1:40 PM onwards",
    venue: "C-Block (Room C-401)",
    auditionDates: [
      "BTECH 1st & 2nd Year, MBA, BBA, BVOC, MTECH (1st year): 18th December",
      "BTECH 3rd & 4th Year, MBA, BBA, BVOC, MTECH (Final year): 21st December",
    ],
    auditionTime: "1:40 PM onwards",
    auditionVenue: "C-Block (Room C-401)",
    registrationUrl: "https://forms.gle/mV1o3ivLhKTKnata9",
    rulesUrl: "https://shorturl.at/OKeHH",
    whatsappUrl: "https://shorturl.at/83zKO",
    coordinators: [
      { name: "Debi Naskar", phone: "+91 8100030287" },
      { name: "Kaushani Chandra", phone: "+91 8240362076" },
      { name: "Srijanee Manna", phone: "+91 9903990490" },
    ],
    subEvents: [
      {
        id: "group-dance",
        title: "Group Dance Audition",
        badge: "Squad · Crew",
        poster: "/images/events/dance-group-audition.jpg",
        registrationLabel: "Register for Group Dance",
        registrationUrl: "https://forms.gle/mV1o3ivLhKTKnata9",
        rulesLabel: "Group Dance Rules",
        rulesUrl: "https://shorturl.at/OKeHH",
        whatsappUrl: "https://shorturl.at/83zKO",
        notes: [
          "Gather your squad, sync your steps, and showcase group chemistry on stage.",
          "Open for MCKVIE 1st–4th Year BTECH, MBA, BBA, BVOC & MTECH squads.",
        ],
      },
      {
        id: "solo-duo-dance",
        title: "Flight of Feet (Solo & Duo)",
        badge: "Solo · Duo",
        poster: "/images/events/dance-solo-duo-audition.jpg",
        registrationLabel: "Register for Solo & Duo",
        registrationUrl: "https://shorturl.at/sPVua",
        rulesLabel: "Solo & Duo Rules",
        rulesUrl: "https://shorturl.at/a85Jp",
        whatsappUrl: "https://shorturl.at/83zKO",
        notes: [
          "Own the stage solo or dance in sync with your partner in Flight of Feet.",
          "Official registration via Flight of Feet Solo & Duo form.",
        ],
      },
    ],
    featured: true,
    image: "/images/events/dance-group-audition.jpg",
  },
  {
    id: "ev-on-3",
    slug: "l-allure",
    serial: "#03",
    title: "L'ALLURE",
    subtitle: "Fashion Show Auditions",
    category: "Fashion Show",
    dayTrack: "day-1",
    tagline:
      "Calling all fashion enthusiasts — step onto the runway, express your style, confidence, creativity, and individuality at UTOPIA 2K27.",
    description:
      "L'ALLURE — UTOPIA 2K27 Fashion Show Auditions, presented by MCKV Institute of Engineering. Whether it is your confidence, creativity, personality, or passion for fashion, this is your chance to own the spotlight and prove that the runway belongs to you.",
    rules: [
      "Open for Students of MCKV Institute of Engineering.",
      "What to bring: Comfortable and presentable attire suitable for a ramp walk.",
      "Carry your own outfit, appropriate footwear, and accessories.",
      "Showtime focuses on confidence, creativity, personality, walk, and stage individuality.",
    ],
    prizePool: "Main Stage Runway Showcase",
    teamSize: "Individual Auditions · MCKVIE",
    dateLabel: "17th & 22nd December Auditions",
    timeLabel: "Auditions · 17th & 22nd Dec",
    venue: "MCKV Institute of Engineering",
    auditionDates: [
      "17th & 22nd December — L'Allure Fashion Show Auditions",
      "Open for Students of MCKV Institute of Engineering",
    ],
    auditionVenue: "MCKV Institute of Engineering",
    registrationUrl: "https://forms.gle/RcJz359GKnUGyZGU9",
    rulesUrl:
      "https://drive.google.com/file/d/1RcZ2HcW9-ouYW8W-Mvm8AyeLM6L99GRE/view?usp=drivesdk",
    coordinators: [
      { name: "Ritika Barui", phone: "+91 78902 52582" },
      { name: "Ayush Samanta", phone: "+91 70034 59443" },
    ],
    featured: true,
    image: "/images/events/l-allure-audition.jpg",
  },
  {
    id: "ev-on-4",
    slug: "band-performance",
    serial: "#04",
    title: "BAND PERFORMANCE",
    subtitle: "Live Band Performance",
    category: "Live Band Performance",
    dayTrack: "day-1",
    tagline: "A musical platform showcasing the talent, instrumental skills, and stage presence of musical bands.",
    description:
      "A musical platform showcasing the talent, instrumental skills, and stage presence of musical bands.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "Main Stage · MCKV Institute of Engineering",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/1.svg",
  },

  // ======================== LIVE PERFORMANCES (3 ATTRACTIONS) ========================
  {
    id: "ev-live-1",
    slug: "artist-performance",
    serial: "#05",
    title: "ARTIST PERFORMANCE",
    subtitle: "Guest Artist · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One guest artist performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one guest artist. The artist's identity remains undisclosed until officially announced.",
    rules: [
      "Guest artist identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "Guest Artist",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: true,
    image: "/gallery/11.svg",
    isTBA: true,
  },
  {
    id: "ev-live-2",
    slug: "live-band-attraction",
    serial: "#06",
    title: "BAND PERFORMANCE",
    subtitle: "Musical Band · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One musical band performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one musical band. The band's identity remains undisclosed until officially announced.",
    rules: [
      "Musical band identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "Musical Band",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/10.svg",
    isTBA: true,
  },
  {
    id: "ev-live-3",
    slug: "dj-performance",
    serial: "#07",
    title: "DJ PERFORMANCE",
    subtitle: "DJ Night · Announcing Soon",
    category: "Live Performance",
    dayTrack: "day-2",
    tagline: "One DJ performing live at UTOPIA 2K27. Identity undisclosed until official announcement.",
    description:
      "UTOPIA 2K27 will feature a major live performance by one DJ. The DJ's identity remains undisclosed until officially announced.",
    rules: [
      "DJ identity and performance schedule will be announced soon.",
    ],
    prizePool: "Live Attraction",
    teamSize: "DJ Set",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/8.svg",
    isTBA: true,
  },

  // ======================== OFF-STAGE EVENTS (3 COMPETITIONS) ========================
  {
    id: "ev-off-1",
    slug: "raw-and-relish",
    serial: "#08",
    title: "RAW AND RELISH",
    subtitle: "Non-Fire Cooking",
    category: "Non-Fire Cooking",
    dayTrack: "offstage",
    tagline: "A culinary competition where participants showcase their creativity and cooking skills without using fire.",
    description:
      "A culinary competition where participants showcase their creativity and cooking skills without using fire.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/29.svg",
  },
  {
    id: "ev-off-2",
    slug: "fandom-forge",
    serial: "#09",
    title: "FANDOM FORGE",
    subtitle: "Cosplay",
    category: "Cosplay",
    dayTrack: "offstage",
    tagline: "A celebration of fandom and imagination where participants bring their favourite fictional characters to life through costumes and performances.",
    description:
      "A celebration of fandom and imagination where participants bring their favourite fictional characters to life through costumes and performances.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/25.svg",
  },
  {
    id: "ev-off-3",
    slug: "scrap-culture",
    serial: "#10",
    title: "SCRAP CULTURE",
    subtitle: "Art from Waste",
    category: "Art from Waste",
    dayTrack: "offstage",
    tagline: "An artistic competition encouraging participants to transform discarded materials into creative and meaningful artwork.",
    description:
      "An artistic competition encouraging participants to transform discarded materials into creative and meaningful artwork.",
    rules: [
      "Detailed rules, judging criteria, and registration guidelines will be announced soon.",
    ],
    prizePool: "Announcing Soon",
    teamSize: "Announcing Soon",
    dateLabel: "29 – 30 January 2027",
    timeLabel: "Announcing Soon",
    venue: "MCKV Institute of Engineering, Liluah, Howrah",
    registrationUrl: "/revealing-soon",
    featured: false,
    image: "/gallery/30.svg",
  },
];
