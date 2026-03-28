export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  date: string;
  image: string;
}

export const blogPosts: BlogPost[] = [
  {
    id: "painting-stem-into-history",
    title: "Painting STEM Into History",
    slug: "painting-stem-into-history",
    excerpt:
      "Exploring the intersection of art and science through hands-on experiences at the Austin STEM Center.",
    date: "2026-02-15",
    image: "/placeholder.svg",
  },
  {
    id: "backside-power-middle-school",
    title: "Discussing Backside Power with Middle School Students",
    slug: "discussing-backside-power-middle-school",
    excerpt:
      "How we brought advanced semiconductor concepts to life for middle school learners.",
    date: "2026-01-28",
    image: "/placeholder.svg",
  },
  {
    id: "first-outbound-field-trip",
    title: "ASC's First Out-Bound Field Trip Lands in Taylor, Texas",
    slug: "first-outbound-field-trip-taylor-texas",
    excerpt:
      "Taking STEM learning on the road — our first off-site field trip to Taylor, Texas.",
    date: "2026-01-10",
    image: "/placeholder.svg",
  },
];
