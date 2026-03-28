export interface SubProgram {
  name: string;
  description: string;
}

export interface Program {
  id: string;
  name: string;
  slug: string;
  description: string;
  subprograms?: SubProgram[];
  image: string;
  accent: string;
  cta: { label: string; href: string };
}

export const programs: Program[] = [
  {
    id: "youth-programming",
    name: "Youth Programming",
    slug: "youth-programming",
    description:
      "Hands-on STEM experiences that connect classroom learning to real-world tools, careers, and problem-solving.",
    subprograms: [
      {
        name: "After School Programs",
        description:
          "Hands-on STEM enrichment after the school day, building skills in engineering, fabrication, and design.",
      },
      {
        name: "Homeschool Enrichment",
        description:
          "Structured STEM curriculum for homeschool students with access to professional-grade equipment.",
      },
      {
        name: "Skill Tracks",
        description:
          "Progressive learning paths in specific disciplines like robotics, woodworking, or electronics.",
      },
      {
        name: "Field Trips",
        description:
          "Guided tours and hands-on workshops for school groups connecting classroom concepts to real-world applications.",
      },
    ],
    image: "/placeholder.svg",
    accent: "var(--prog-teal)",
    cta: { label: "Explore Programs", href: "/programs/youth-programming" },
  },
  {
    id: "summer-camps",
    name: "Summer Camps",
    slug: "summer-camps",
    description:
      "Immersive, multi-day experiences that give students the time and space to explore, build, and create through hands-on projects, collaboration, and experimentation.",
    image: "/placeholder.svg",
    accent: "var(--prog-teal)",
    cta: { label: "View Camps", href: "/programs/summer-camps" },
  },
  {
    id: "workforce-development",
    name: "Workforce Development",
    slug: "workforce-development",
    description:
      "Practical, real-world training that builds confidence, capability, and connection to modern tools and processes for high school students and young adults.",
    subprograms: [
      {
        name: "Manufacturing Pathways",
        description:
          "Industry-aligned training in modern manufacturing processes, CNC machining, and fabrication.",
      },
      {
        name: "Certifications & Real World Skills",
        description:
          "Recognized credentials and hands-on experience with industry-relevant equipment and workflows.",
      },
      {
        name: "Internships & Apprenticeships",
        description:
          "On-the-job learning with industry partners that bridges education and employment.",
      },
    ],
    image: "/placeholder.svg",
    accent: "var(--prog-blue)",
    cta: { label: "Learn More", href: "/programs/workforce-development" },
  },
  {
    id: "robotics",
    name: "Robotics",
    slug: "robotics",
    description:
      "Competitive robotics teams and student leadership development across FRC, FTC, FLL, and more.",
    subprograms: [
      {
        name: "FRC (FIRST Robotics Competition)",
        description:
          "Full-scale robot design, build, and competition for high school students.",
      },
      {
        name: "FTC (FIRST Tech Challenge)",
        description: "Mid-scale robotics competition building engineering skills.",
      },
      {
        name: "FLL (FIRST LEGO League)",
        description: "Entry-level robotics for younger students exploring STEM fundamentals.",
      },
      {
        name: "Student Leadership",
        description:
          "Mentorship and leadership development through robotics team management and community engagement.",
      },
    ],
    image: "/placeholder.svg",
    accent: "var(--prog-purple)",
    cta: { label: "Join a Team", href: "/programs/robotics" },
  },
  {
    id: "professional-development",
    name: "Professional Development",
    slug: "professional-development",
    description:
      "Interactive, hands-on workshops for educators, corporate teams, and organizations looking to build practical skills and improve problem-solving.",
    image: "/placeholder.svg",
    accent: "var(--prog-blue)",
    cta: { label: "View Workshops", href: "/programs/professional-development" },
  },
];
