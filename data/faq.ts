export type FaqCategory = "General" | "Events & Auditions" | "Sponsors & Partners";

export interface FaqItem {
  id: string;
  category: FaqCategory;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES: Array<"All" | FaqCategory> = [
  "All",
  "General",
  "Events & Auditions",
  "Sponsors & Partners",
];

export const FAQ_DATA: FaqItem[] = [
  {
    id: "faq-dates",
    category: "General",
    question: "When and where is UTOPIA 2K27 taking place?",
    answer:
      "UTOPIA 2K27 — the annual cultural program of MCKV Institute of Engineering — takes place on 29 & 30 January 2027 at 243, G. T. Road (North), Liluah, Howrah, West Bengal – 711204.",
  },
  {
    id: "faq-theme",
    category: "General",
    question: "What is the official theme of UTOPIA 2K27?",
    answer:
      "The official approved theme of UTOPIA 2K27 is “Echoes of Euphoria” — celebrating music, dance, fashion, creativity, and student talent across two days.",
  },
  {
    id: "faq-dance-auditions",
    category: "Events & Auditions",
    question: "How do I register and audition for Group Dance and Flight of Feet (Solo & Duo)?",
    answer:
      "Auditions take place at C-Block (Room C-401) from 1:40 PM onwards on 18th December (BTECH 1st & 2nd Year, MBA, BBA, BVOC, MTECH 1st Year) and 21st December (BTECH 3rd & 4th Year, MBA, BBA, BVOC, MTECH Final Year). Both Group Dance and Flight of Feet Solo & Duo have dedicated official registration links and rulebooks on the Dance page under /events/flight-of-feet.",
  },
  {
    id: "faq-fashion-auditions",
    category: "Events & Auditions",
    question: "What are the requirements for L'Allure Fashion Show auditions?",
    answer:
      "L'Allure auditions are open for students of MCKV Institute of Engineering on 17th & 22nd December. Bring comfortable and presentable ramp-walk attire, your own outfit, appropriate footwear, and accessories. Register through the L'Allure form on /events/l-allure.",
  },
  {
    id: "faq-other-events",
    category: "Events & Auditions",
    question: "When will details for Octet, Band Performance, Off-Stage events, and Pro-Show artists be released?",
    answer:
      "Rulebooks and audition dates for Octet, Band Performance, Raw and Relish, Fandom Forge, and Scrap Culture, along with our three Day 01 & Day 02 live performance headliners, are being revealed soon on the Events and Schedule pages.",
  },
  {
    id: "faq-sponsor-how",
    category: "Sponsors & Partners",
    question: "How can a brand or company sponsor UTOPIA 2K27?",
    answer:
      "Brands can partner under Platinum (₹50,000–₹65,000), Gold (₹35,000–₹45,000), Silver (₹25,000–₹30,000), or sponsor flagship individual competitions. Visit /sponsors to review tier benefits, choose a package, or reach us at utopiaculturalfestmckvie@gmail.com.",
  },
  {
    id: "faq-sponsor-reach",
    category: "Sponsors & Partners",
    question: "What audience and on-ground visibility do UTOPIA sponsors receive?",
    answer:
      "UTOPIA gathers 3,000+ campus visitors from 40+ visiting colleges across Howrah and Kolkata. Platinum and Gold tiers include stage backdrop and LED screen branding, T-shirt sleeve logo placement, complimentary campus stalls, anchor announcements, and seminar publicity.",
  },
];
