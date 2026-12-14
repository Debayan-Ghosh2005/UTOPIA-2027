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

export interface AuditionScheduleRow {
  category: string;
  date: string;
}

export interface EventRuleItem {
  text: string;
  subItems?: string[];
}

export interface EventCoordinator {
  name: string;
  yearDepartment: string;
  phone: string;
}

export interface EventPoster {
  src: string;
  alt: string;
  label: string;
}

export interface FlightOfFeetPart {
  id: "solo-duo" | "group-dance";
  partLabel: string;
  title: string;
  categoryType: "Competitive" | "Non-Competitive";
  poster: EventPoster;
  descriptionParagraphs: string[];
  competitionCategories?: string[];
  auditionSchedule: AuditionScheduleRow[];
  time: string;
  venue: string;
  rules: EventRuleItem[];
  importantInfo: string[];
  verifiedRegistrationUrl?: string;
  registrationButtonLabel?: string;
  pendingLinksNote?: string;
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
  featured: boolean;
  image: string;
  isTBA?: boolean;
}

export const FLIGHT_OF_FEET_POSTERS: EventPoster[] = [
  {
    src: "/images/events/flight-of-feet-solo-duo-poster.jpg",
    alt: "UTOPIA 2K27 Solo & Duo Dance Audition Official Poster",
    label: "Solo & Duo Dance",
  },
  {
    src: "/images/events/flight-of-feet-group-dance-poster.jpg",
    alt: "UTOPIA 2K27 Group Dance Audition Official Poster",
    label: "Group Dance",
  },
];

export const FLIGHT_OF_FEET_PARTS: FlightOfFeetPart[] = [
  {
    id: "solo-duo",
    partLabel: "Part 1",
    title: "Solo & Duo Dance Competition",
    categoryType: "Competitive",
    poster: FLIGHT_OF_FEET_POSTERS[0],
    descriptionParagraphs: [
      "Got the rhythm, the moves, and the confidence to own the spotlight?",
      "Flight of Feet brings you an opportunity to showcase your individual talent or dance chemistry with a partner. Whether you prefer performing solo or synchronizing your moves with someone special, step forward and let your performance speak.",
    ],
    competitionCategories: ["Solo Dance", "Duo Dance"],
    auditionSchedule: [
      { category: "B.Tech 1st & 2nd Year", date: "18 December 2026" },
      { category: "B.Tech 3rd & 4th Year", date: "21 December 2026" },
    ],
    time: "1:40 PM onwards",
    venue: "C-Block, Room C-401",
    rules: [
      { text: "Participants must register in advance through the official registration form." },
      { text: "The competition consists of two categories: Solo and Duo." },
      {
        text: "Selection criteria:",
        subItems: [
          "Solo: One participant from 1st Year and one participant from 2nd Year will be selected. More than one participant may be selected from 3rd & 4th Year.",
          "Duo: One duo from 1st Year and one duo from 2nd Year will be selected. More than one duo may be selected from 3rd & 4th Year.",
        ],
      },
      { text: "Participants must prepare a dance routine of approximately one minute for the audition." },
      { text: "All dance styles and genres are welcome." },
      { text: "Participants must arrange and bring their own music." },
      { text: "Participants registering for the Solo category cannot participate in the Duo category." },
      { text: "Participants must arrive on time and be ready for their allotted audition." },
    ],
    importantInfo: [
      "Participation will only be considered after successful registration.",
      "The choreographer may select talented participants for the Official Dance Team based on their skills, performance, and potential.",
      "Final selections will be made by the choreographer and the Dance Committee.",
    ],
    verifiedRegistrationUrl:
      "https://docs.google.com/forms/d/e/1FAIpQLSdyeSPRNT3makuLdofDgz9uN31wooQwUJo-TDX9_M9MuzQNig/viewform",
    registrationButtonLabel: "Register for Solo & Duo",
  },
  {
    id: "group-dance",
    partLabel: "Part 2",
    title: "Group Dance Performance",
    categoryType: "Non-Competitive",
    poster: FLIGHT_OF_FEET_POSTERS[1],
    descriptionParagraphs: [
      "More people, more moves, more madness!",
      "Bring your squad together and take over the stage with your energy, coordination, creativity, and chemistry.",
      "The Group Dance Performance is a non-competitive opportunity for dance groups to showcase their collective talent at UTOPIA 2K27.",
      "Get your crew together, choose your beats, prepare your choreography, and make the audience groove!",
    ],
    auditionSchedule: [
      { category: "B.Tech 1st & 2nd Year", date: "18 December 2026" },
      { category: "B.Tech 3rd & 4th Year", date: "21 December 2026" },
    ],
    time: "1:40 PM onwards",
    venue: "C-Block, Room C-401",
    rules: [
      { text: "Participants must register in advance through the official registration form." },
      {
        text: "Only ONE representative from each group should fill out the registration form on behalf of the entire group. Individual group members do not need to submit separate forms.",
      },
      {
        text: "Only group performances are allowed. Solo performances will not be entertained in this category.",
      },
      { text: "Each group must prepare a dance routine of approximately one minute for the audition." },
      {
        text: "Every member of the group must be present during the audition. The entire group must perform together. Individual auditions will not be entertained.",
      },
      {
        text: "Selection criteria:",
        subItems: [
          "1st Year: One group will be selected.",
          "2nd Year: One group will be selected.",
          "3rd & 4th Year: More than one group may be selected.",
        ],
      },
      { text: "All dance styles and genres are welcome." },
      { text: "Each group must arrange and bring their own music." },
      { text: "All group members must arrive on time and be ready to perform." },
    ],
    importantInfo: [
      "Participation will only be considered after successful registration.",
      "Selection will be based on overall group performance, coordination, creativity, and stage presence.",
      "Selected groups will get the opportunity to perform at the Cultural Fest.",
    ],
    verifiedRegistrationUrl: "https://forms.gle/mV1o3ivLhKTKnata9",
    registrationButtonLabel: "Register for Group Dance",
    pendingLinksNote:
      "Official Group Dance rules document shortlink requires organizer verification; complete rules are listed above.",
  },
];

export const FLIGHT_OF_FEET_COORDINATORS: EventCoordinator[] = [
  { name: "Debi Naskar", yearDepartment: "4th Year, IT", phone: "+91 8100030287" },
  { name: "Kaushani Chandra", yearDepartment: "4th Year, IT", phone: "+91 8240362076" },
  { name: "Srijani Manna", yearDepartment: "4th Year, ECE", phone: "+91 9903990490" },
];

export interface LAllureDetails {
  title: string;
  subtitle: string;
  categoryType: "Competitive";
  intro: string;
  eligibility: string;
  poster: EventPoster;
  auditionInfo: {
    date: string;
    time: string;
    venue: string;
  };
  rules: string[];
  registrationUrl: string;
  rulesUrl: string;
  closingNote: string;
  coordinators: EventCoordinator[];
}

export const L_ALLURE_DETAILS: LAllureDetails = {
  title: "L'ALLURE",
  subtitle: "Fashion Show Auditions",
  categoryType: "Competitive",
  intro:
    "Calling all fashion enthusiasts! The runway awaits! Showcase your confidence, creativity, personality, and unique style at L'ALLURE, the Fashion Show of UTOPIA 2K27.",
  eligibility: "Open to all students of MCKV Institute of Engineering.",
  poster: {
    src: "/images/events/l-allure-poster.jpg",
    alt: "L'ALLURE — UTOPIA 2K27 Fashion Show Auditions Official Poster",
    label: "Fashion Show Auditions Poster",
  },
  auditionInfo: {
    date: "To be announced",
    time: "To be announced",
    venue: "To be announced",
  },
  rules: [
    "All participants must register through the official Google Form.",
    "Report at the venue at least 15 minutes before the audition.",
    "Wear comfortable and presentable attire suitable for a ramp walk.",
    "Bring your own outfit, appropriate footwear, and accessories.",
    "Each participant will get a short ramp walk to showcase confidence and stage presence.",
    "The judges' and coordinators' decisions will be final.",
    "Shortlisted participants must attend rehearsals before the final event.",
    "Participants must join the official WhatsApp group for updates.",
    "Misconduct or indiscipline may lead to disqualification.",
  ],
  registrationUrl: "https://forms.gle/RcJz359GKnUGyZGU9",
  rulesUrl:
    "https://drive.google.com/file/d/1RcZ2HcW9-ouYW8W-Mvm8AyeLM6L99GRE/view?usp=drivesdk",
  closingNote: "Bring your style, confidence, and attitude. Own the runway!",
  coordinators: [
    { name: "Ritika Barui", yearDepartment: "Fashion Show Coordinator", phone: "+91 78902 52582" },
    { name: "Ayush Samanta", yearDepartment: "Fashion Show Coordinator", phone: "+91 70034 59443" },
  ],
};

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
    image: "/images/art/baithak-dusk.jpg",
  },
  {
    id: "ev-on-2",
    slug: "flight-of-feet",
    serial: "#02",
    title: "FLIGHT OF FEET",
    subtitle: "Solo & Duo Dance · Group Dance",
    category: "Dance Competition",
    dayTrack: "day-1",
    tagline:
      "Two distinct dance categories at UTOPIA 2K27: Competitive Solo & Duo Dance and Non-Competitive Group Dance Performance.",
    description:
      "A celebration of rhythm, movement, choreography, and dance talent featuring two distinct categories: Competitive Solo & Duo Dance Competition and Non-Competitive Group Dance Performance.",
    rules: [
      "Divided into Part 1: Solo & Duo Dance Competition (Competitive) and Part 2: Group Dance Performance (Non-Competitive).",
      "Auditions on 18 December 2026 (B.Tech 1st & 2nd Year) and 21 December 2026 (B.Tech 3rd & 4th Year) from 1:40 PM onwards at C-Block, Room C-401.",
    ],
    prizePool: "Competitive & Showcase",
    teamSize: "Solo, Duo & Group",
    dateLabel: "Auditions: 18 & 21 Dec 2026",
    timeLabel: "1:40 PM onwards",
    venue: "C-Block, Room C-401",
    registrationUrl: "/events/flight-of-feet",
    featured: true,
    image: "/images/events/flight-of-feet-solo-duo-poster.jpg",
  },
  {
    id: "ev-on-3",
    slug: "l-allure",
    serial: "#03",
    title: "L'ALLURE",
    subtitle: "Fashion Show Auditions · Competitive",
    category: "Fashion Show",
    dayTrack: "day-1",
    tagline:
      "Calling all fashion enthusiasts! Showcase your confidence, creativity, personality, and unique style at L'ALLURE, the Fashion Show of UTOPIA 2K27.",
    description:
      "Showcase your confidence, creativity, personality, and unique style at L'ALLURE, the Fashion Show of UTOPIA 2K27. Open to all students of MCKV Institute of Engineering.",
    rules: [
      "All participants must register through the official Google Form.",
      "Report at the venue at least 15 minutes before the audition.",
      "Wear comfortable and presentable attire suitable for a ramp walk.",
      "Bring your own outfit, appropriate footwear, and accessories.",
      "Each participant will get a short ramp walk to showcase confidence and stage presence.",
      "The judges' and coordinators' decisions will be final.",
      "Shortlisted participants must attend rehearsals before the final event.",
      "Participants must join the official WhatsApp group for updates.",
      "Misconduct or indiscipline may lead to disqualification.",
    ],
    prizePool: "Competitive",
    teamSize: "All MCKVIE Students",
    dateLabel: "Auditions: To be announced",
    timeLabel: "To be announced",
    venue: "To be announced",
    registrationUrl: "/events/l-allure",
    featured: true,
    image: "/images/events/l-allure-poster.jpg",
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
    image: "/images/art/music-alaap.jpg",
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
    image: "/images/art/music-alaap.jpg",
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
    image: "/images/art/hero-courtyard.jpg",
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
    image: "/images/art/sponsor-stage.jpg",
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
    image: "/images/art/gallery-craft.jpg",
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
    image: "/images/art/gallery-theatre.jpg",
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
    image: "/images/art/gallery-crowd.jpg",
  },
];
