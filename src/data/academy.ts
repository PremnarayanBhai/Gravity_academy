// Central, editable business information. Only facts from the academy's own posters/signage.
// Anything not confirmed by the client (timings, fees, email, exact map pins…) is intentionally absent.

export const academy = {
  name: "Gravity Academy",
  tagline: "The Future Begins Here",
  type: "Tuition Classes and Academic Coaching Institute",
  city: "Chandkheda, Ahmedabad",
  region: "Gujarat",
  country: "IN",
  phone: {
    display: "+91 98983 33728",
    short: "98983 33728",
    tel: "tel:+919898333728",
    whatsapp: "https://wa.me/919898333728",
    whatsappNumber: "919898333728",
  },
  mediums: ["English Medium", "Hindi Medium"],
  boards: ["CBSE", "GSEB", "ICSE"],
  // Advertised on the academy's "Features" banner. Do not raise the figure without client confirmation.
  experience: { value: 15, label: "15+ Years of Teaching Experience" },
  batchNote:
    "Board, medium and programme availability can differ between branches and batches. Please enquire for current batch details.",
} as const;

export type Branch = {
  id: "head-office" | "branch-office";
  label: string;
  name: string;
  area: string;
};

export const branches: Branch[] = [
  { id: "head-office", label: "Head Office", name: "Central Square", area: "New Chandkheda" },
  { id: "branch-office", label: "Branch Office", name: "Nakshatra", area: "IOC Road" },
];

/** Google Maps search link built from the address text only (no invented coordinates). */
export function mapsUrl(branch: Branch) {
  const q = `Gravity Academy ${branch.name} ${branch.area} Chandkheda Ahmedabad`;
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`;
}

export const features = [
  { id: "experience", title: "15+ Years of Teaching Experience", text: "More than fifteen years of expertise in coaching students." },
  { id: "team", title: "Experienced Teaching Team", text: "A highly experienced team focused on clear explanations and concept building." },
  { id: "batches", title: "Board-Specific Batches", text: "Separate batches for CBSE, GSEB and ICSE so lessons follow the right syllabus." },
  { id: "ptm", title: "Parent–Teacher Meetings", text: "Parent–teacher meetings that keep families involved in their child's progress." },
  { id: "friendly", title: "Student-Friendly Environment", text: "A student-friendly environment where asking questions feels natural." },
  { id: "ac", title: "Air-Conditioned Classrooms", text: "Air-conditioned classrooms for comfortable, focused learning." },
] as const;

export type FeatureId = (typeof features)[number]["id"];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/courses", label: "Courses" },
  { href: "/about", label: "About Us" },
] as const;
