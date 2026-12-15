export const SPONSOR_TIERS = [
  {
    id: "platinum",
    name: "Platinum",
    title: "Platinum Event Sponsor",
    price: "₹50,000–₹65,000",
    benefits: [
      "Logo on the right sleeve of the festival T-shirt",
      "Logo directly below Associate Title Sponsor logos on the stage backdrop, posters, and/or banners",
      "Free stall at the event venue",
      "Two anchor announcements during breaks in the sponsored event",
      "Brand display on the on-stage LED backdrop four times during the sponsored event",
      "Seminar publicity twice per day plus once per event, if required",
      "Domain-specific students’ database, if required",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    title: "Gold Event Sponsor",
    price: "₹35,000–₹45,000",
    benefits: [
      "Logo below Platinum Event Sponsor logos on the stage backdrop, posters, and/or banners",
      "Free stall at the event venue",
      "Logo on the left sleeve of the festival T-shirt",
      "Two anchor announcements during breaks in the sponsored event",
      "Brand display on the on-stage LED backdrop twice during the sponsored event",
      "Seminar publicity, if required",
    ],
  },
  {
    id: "silver",
    name: "Silver",
    title: "Silver Sponsor",
    price: "₹25,000–₹30,000",
    benefits: ["Logo displayed on electronic screens", "Anchor announcement"],
  },
] as const;

export const MAIN_SPONSOR_EVENTS = [
  {
    id: "fashion",
    name: "L’ALLURE",
    type: "Fashion show",
    image: "/images/events/l-allure-audition.jpg",
    description: "A natural fit for jewellery and clothing brands looking to connect with an audience drawn to fashion and design.",
  },
  {
    id: "flight",
    name: "FLIGHT OF FEET",
    type: "Dance competition",
    image: "/images/events/dance-group-audition.jpg",
    description: "Back student dancers as they share the choreography and movement they’ve made their own.",
  },
  {
    id: "octet",
    name: "OCTET",
    type: "Singing competition",
    image: "/gallery/12.svg",
    description: "Support student vocalists as they bring their own interpretations to the stage.",
  },
  {
    id: "band",
    name: "BAND PERFORMANCE",
    type: "Live music",
    image: "/gallery/1.svg",
    description: "Bring your brand to a live set that gives festivalgoers a reason to gather around the stage.",
  },
] as const;

export const SIDE_SPONSOR_EVENTS = [
  { id: "raw-and-relish", name: "Raw and Relish", type: "Non-fire cooking" },
  { id: "fandom-forge", name: "Fandom Forge", type: "Cosplay" },
  { id: "scrap-culture", name: "Scrap Culture", type: "Art from waste" },
] as const;

export const SPONSOR_STATS = [
  { id: "footfall", value: 3000, suffix: "+", label: "Festival footfall", detail: "Across UTOPIA 2027" },
  { id: "colleges", value: 40, suffix: "+", label: "Visiting colleges", detail: "An intercollege audience" },
  {
    id: "events",
    value: MAIN_SPONSOR_EVENTS.length + SIDE_SPONSOR_EVENTS.length,
    suffix: "",
    label: "Total events",
    detail: "Main and side events",
  },
] as const;

export const SPONSOR_SUBMISSION_URL =
  "https://docs.google.com/forms/d/e/1FAIpQLSdE7wkvlkS7R-B-pNTvhk5Dp-1tI93pCIxUNC0RbC3za3Fe5A/viewform";
