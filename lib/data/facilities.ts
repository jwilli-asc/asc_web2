export interface Facility {
  id: string;
  name: string;
  description: string;
  equipment: string[];
  image: string;
}

export const facilities: Facility[] = [
  {
    id: "first-arena",
    name: "FIRST Arena",
    description:
      "A dedicated build, testing, and competition-style practice space designed to support advanced robotics engineering and teamwork. Equipped with modular field components, safety barriers, tools, and power infrastructure for FRC robot assembly, testing, and match simulation.",
    equipment: [
      "Full competition field",
      "Modular field components",
      "Safety barriers",
      "Power infrastructure",
      "Assembly space",
    ],
    image: "/placeholder.svg",
  },
  {
    id: "wood-shop",
    name: "Wood Shop",
    description:
      "A space where learners explore raw material transformation. Features a large-format CNC router with a 4×8 cutting area, capable of handling full sheets of plywood and large-scale builds, housed in a separate viewing room.",
    equipment: [
      "Shop Sabre CNC router (4×8)",
      "Table saws",
      "Miter saws",
      "Drill presses",
      "Routers",
      "Spindle sanders",
      "Dust collection systems",
    ],
    image: "/placeholder.svg",
  },
  {
    id: "metal-shop",
    name: "Metal Shop",
    description:
      "A full-scale metal shop that gives learners rare access to the tools and processes used in modern manufacturing. Designed for field trips, workforce development, and pre-apprenticeship training.",
    equipment: [
      "CNC mill",
      "Fiber laser",
      "Multiple CO₂ lasers",
      "Manual machining tools",
      "Planned CNC press brake",
      "Planned welding equipment",
    ],
    image: "/placeholder.svg",
  },
  {
    id: "electronics-lab",
    name: "Electronics Lab",
    description:
      "A combined electronics and computer lab for hardware and software skill development. Supports circuit building, microcontrollers, servos, and power systems with soldering stations and computer teardown capabilities.",
    equipment: [
      "Soldering stations",
      "Power supplies",
      "Microcontrollers",
      "Circuit components",
      "CAD/vector design software",
      "Oscilloscopes",
    ],
    image: "/placeholder.svg",
  },
  {
    id: "makerspace",
    name: "Maker Space",
    description:
      "A prototyping and fabrication space requiring a controlled environment. Contains 3D printers capable of engineering-grade materials, vacuum forming machines, sewing machines, and dye-sublimation printers.",
    equipment: [
      "3D printers (engineering-grade)",
      "Vacuum forming machines",
      "Sewing machines",
      "Dye-sublimation printers",
    ],
    image: "/placeholder.svg",
  },
  {
    id: "teaching-kitchen",
    name: "Teaching Kitchen",
    description:
      "A functional learning space designed to support programming, events, and hands-on experiences that connect food, science, and community. Supports culinary exploration, nutrition-based learning, and hospitality for workshops and community events.",
    equipment: [
      "Commercial appliances",
      "Prep stations",
      "Group cooking setup",
      "Serving equipment",
    ],
    image: "/placeholder.svg",
  },
];
