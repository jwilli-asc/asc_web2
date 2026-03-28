export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const team: TeamMember[] = [
  { name: "Peter Wang", role: "Co-Founder", image: "/placeholder.svg" },
  { name: "Evan Marchman", role: "Co-Founder", image: "/placeholder.svg" },
  { name: "Danny Beesley", role: "Executive Director", image: "/placeholder.svg" },
  { name: "Lexi Little", role: "Chief Operations Officer", image: "/placeholder.svg" },
  {
    name: "Adrian Perez",
    role: "Experiential Learning & Content",
    image: "/placeholder.svg",
  },
  {
    name: "Luke Spence",
    role: "Director of Shop & Mentorship",
    image: "/placeholder.svg",
  },
  { name: "Rylee Lippenholz", role: "Logistics Manager", image: "/placeholder.svg" },
  {
    name: "Meason Wiley",
    role: "Experiential Learning & Design",
    image: "/placeholder.svg",
  },
  { name: "Joseph Williams", role: "Shop Steward", image: "/placeholder.svg" },
];
