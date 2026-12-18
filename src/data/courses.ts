// Programmes as advertised on the academy's posters. No durations, fees, timings or
// subject combinations are listed because none were supplied.

export type CategoryId = "school" | "higher-secondary" | "entrance" | "college";

export type ArtId =
  | "school"
  | "science"
  | "commerce"
  | "humanities"
  | "jee"
  | "neet"
  | "bcom"
  | "bba"
  | "higher-secondary"
  | "entrance"
  | "college";

export const categories: {
  id: CategoryId;
  number: string;
  title: string;
  level: string;
  filterLabel: string;
  summary: string;
  description: string;
  art: ArtId;
}[] = [
  {
    id: "school",
    number: "01",
    title: "School Foundation",
    level: "Classes 1–10",
    filterLabel: "Classes 1–10",
    summary: "All Subjects",
    description: "Strong basics across every subject, from first lessons to board-exam year.",
    art: "school",
  },
  {
    id: "higher-secondary",
    number: "02",
    title: "Higher Secondary",
    level: "Classes 11–12",
    filterLabel: "Classes 11–12",
    summary: "Science, Commerce and Humanities",
    description: "Focused coaching for the stream your child has chosen.",
    art: "higher-secondary",
  },
  {
    id: "entrance",
    number: "03",
    title: "Entrance Exams",
    level: "Competitive Preparation",
    filterLabel: "JEE & NEET",
    summary: "JEE and NEET",
    description: "Preparation for India's engineering and medical entrance examinations.",
    art: "entrance",
  },
  {
    id: "college",
    number: "04",
    title: "College Coaching",
    level: "Undergraduate",
    filterLabel: "B.Com & BBA",
    summary: "B.Com and BBA",
    description: "Subject support for commerce and business administration students.",
    art: "college",
  },
];

export type Programme = {
  id: string;
  category: CategoryId;
  name: string;
  level: string;
  summary: string;
  details: string[];
  art: ArtId;
};

const BOARDS = "CBSE, GSEB and ICSE";
const MEDIUM = "English and Hindi Medium";

export const programmes: Programme[] = [
  {
    id: "school-coaching",
    category: "school",
    name: "School Coaching",
    level: "Classes 1 to 10",
    summary:
      "Complete academic coaching for school students, building the reading, reasoning and study habits that every later stage depends on.",
    details: ["All Subjects", BOARDS, MEDIUM, "Board-specific batches"],
    art: "school",
  },
  {
    id: "science",
    category: "higher-secondary",
    name: "Science",
    level: "Classes 11 and 12",
    summary: "Higher secondary coaching for Science students, with a focus on understanding concepts rather than memorising them.",
    details: ["Science stream", "Classes 11 & 12", MEDIUM],
    art: "science",
  },
  {
    id: "commerce",
    category: "higher-secondary",
    name: "Commerce",
    level: "Classes 11 and 12",
    summary: "Higher secondary coaching for Commerce students, building clarity and confidence in core commerce subjects.",
    details: ["Commerce stream", "Classes 11 & 12", MEDIUM],
    art: "commerce",
  },
  {
    id: "humanities",
    category: "higher-secondary",
    name: "Humanities",
    level: "Classes 11 and 12",
    summary: "Higher secondary coaching for Humanities students, encouraging clear thinking and well-structured answers.",
    details: ["Humanities stream", "Classes 11 & 12", MEDIUM],
    art: "humanities",
  },
  {
    id: "jee",
    category: "entrance",
    name: "JEE Preparation",
    level: "Engineering Entrance",
    summary: "Preparation for the Joint Entrance Examination, strengthening the problem-solving foundation that engineering aspirants need.",
    details: ["Competitive examination", "Engineering entrance"],
    art: "jee",
  },
  {
    id: "neet",
    category: "entrance",
    name: "NEET Preparation",
    level: "Medical Entrance",
    summary: "Preparation for the National Eligibility cum Entrance Test for students aiming for a career in medicine.",
    details: ["Competitive examination", "Medical entrance"],
    art: "neet",
  },
  {
    id: "bcom",
    category: "college",
    name: "B.Com Coaching",
    level: "Bachelor of Commerce",
    summary: "Academic coaching for B.Com students who want steady support with their university coursework.",
    details: ["College education", "Commerce"],
    art: "bcom",
  },
  {
    id: "bba",
    category: "college",
    name: "BBA Coaching",
    level: "Bachelor of Business Administration",
    summary: "Academic coaching for BBA students, helping them keep up with concepts across their business subjects.",
    details: ["College education", "Business administration"],
    art: "bba",
  },
];

export const programmeOptions = [
  ...programmes.map((p) => `${p.name} (${p.level})`),
  "Not sure yet – please advise",
];

export const faqs = [
  {
    q: "Which classes does Gravity Academy cover?",
    a: "Gravity Academy offers coaching for Classes 1 to 10 (all subjects), Classes 11 and 12 (Science, Commerce and Humanities), college coaching for B.Com and BBA, and preparation for JEE and NEET.",
  },
  {
    q: "Which education boards are supported?",
    a: "The academy advertises coaching for CBSE, GSEB and ICSE students, with separate board-specific batches. Please enquire to confirm the current batches for your child's board and class.",
  },
  {
    q: "Are English and Hindi medium batches available?",
    a: "Yes. Gravity Academy advertises both English medium and Hindi medium coaching. Availability can vary by class and branch, so please check current batches when you enquire.",
  },
  {
    q: "Does the academy offer JEE and NEET coaching?",
    a: "Yes. JEE and NEET preparation are part of the academy's competitive examination programmes.",
  },
  {
    q: "Where are the academy branches located?",
    a: "The Head Office is at Central Square, New Chandkheda, and the Branch Office is at Nakshatra, IOC Road, in Chandkheda, Ahmedabad.",
  },
  {
    q: "How can I enquire about current batches?",
    a: "Call +91 98983 33728, or use the Enquire Now form to send your details on WhatsApp. The team will share current batch and admission details.",
  },
];
