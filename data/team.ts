export type TeamGroup =
  | "Program Coordinators"
  | "Event Coordinators";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  group: TeamGroup;
  department?: string;
  /** Empty string until real member portraits are dropped into /public/images/team/ */
  image: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
}

export const TEAM_GROUPS: TeamGroup[] = [
  "Program Coordinators",
  "Event Coordinators",
];

// Verified official coordinators supplied in project & event data.
export const TEAM_DATA: TeamMember[] = [
  {
    id: "tm-1",
    name: "Mr. Argha Kamal Saha",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "arghakamal.527@gmail.com",
    phone: "+91 78907 35867",
  },
  {
    id: "tm-2",
    name: "Mr. Avinandan Chakraborty",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "avinandan011@gmail.com",
    phone: "+91 91239 80172",
  },
  {
    id: "tm-3",
    name: "Mr. Ratul Khan",
    role: "Program Coordinator",
    group: "Program Coordinators",
    department: "UTOPIA 2K27",
    image: "",
    email: "khanratul8777@gmail.com",
    phone: "+91 87775 23220",
  },
  {
    id: "tm-4",
    name: "Debi Naskar",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, IT",
    image: "",
    phone: "+91 8100030287",
  },
  {
    id: "tm-5",
    name: "Kaushani Chandra",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, IT",
    image: "",
    phone: "+91 8240362076",
  },
  {
    id: "tm-6",
    name: "Srijani Manna",
    role: "Flight of Feet Coordinator",
    group: "Event Coordinators",
    department: "4th Year, ECE",
    image: "",
    phone: "+91 9903990490",
  },
  {
    id: "tm-7",
    name: "Ritika Barui",
    role: "L'Allure Coordinator",
    group: "Event Coordinators",
    department: "Fashion Show",
    image: "",
    phone: "+91 78902 52582",
  },
  {
    id: "tm-8",
    name: "Ayush Samanta",
    role: "L'Allure Coordinator",
    group: "Event Coordinators",
    department: "Fashion Show",
    image: "",
    phone: "+91 70034 59443",
  },
  {
    id: "tm-9",
    name: "Hindola Ghosh",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 9547096134",
  },
  {
    id: "tm-10",
    name: "Joyita Chakraborty",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8240688097",
  },
  {
    id: "tm-11",
    name: "Subhronil Chakraborty",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8961630142",
  },
  {
    id: "tm-12",
    name: "Tamojit Hatua",
    role: "Octet & Band Coordinator",
    group: "Event Coordinators",
    department: "Music Competition",
    image: "",
    phone: "+91 8420925735",
  },
];
