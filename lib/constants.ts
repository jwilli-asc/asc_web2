export const SITE = {
  name: "Austin STEM Center",
  shortName: "ASC",
  tagline: "We're Redesigning How the World Learns",
  description:
    "Austin STEM Center is a nonprofit innovation hub where students, educators, and professionals engage in hands-on learning by solving real-world problems. Robotics anchors our work, supported by engineering, design, and applied technology that bring ideas to life.",
  mission:
    "Austin STEM Center (ASC) is a nonprofit innovation hub where schools, companies, and communities come together to solve real problems and grow real talent.",
  phone: "(512) 220-1698",
  email: "info@austinstemcenter.org",
  address: "11525 Stonehollow Dr., Suite A100, Austin, TX 78758, USA",
  mapsUrl:
    "https://www.google.com/maps/place/11525+Stonehollow+Dr+Suite+A100,+Austin,+TX+78758",
} as const;

export type NavLink = {
  label: string;
  href: string;
  children?: NavLink[];
};

export const NAV_LINKS: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Facilities", href: "/facilities" },
  {
    label: "Programs",
    href: "/programs",
    children: [
      { label: "Youth Programming", href: "/programs/youth-programming" },
      {
        label: "Summer Camps",
        href: "/programs/summer-camps",
        children: [
          { label: "View Camps", href: "/programs/summer-camps/view" },
          { label: "Register for Camps", href: "/programs/summer-camps/register" },
        ],
      },
      { label: "Workforce Development", href: "/programs/workforce-development" },
      { label: "Robotics", href: "/programs/robotics" },
      { label: "Professional Development", href: "/programs/professional-development" },
    ],
  },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const SOCIALS = {
  facebook: "https://facebook.com/austinstemcenter",
  instagram: "https://instagram.com/austinstemcenter",
  x: "https://x.com/austinstemcenter",
  youtube: "https://youtube.com/@austinstemcenter",
  tiktok: "https://tiktok.com/@austinstemcenter",
  bluesky: "https://bsky.app/profile/austinstemcenter",
  amazon: "https://amazon.com",
  google: "https://g.page/austinstemcenter",
} as const;
