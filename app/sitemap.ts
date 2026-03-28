import type { MetadataRoute } from "next";

const BASE_URL = "https://austinstemcenter.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "/",
    "/about",
    "/facilities",
    "/programs",
    "/programs/youth-programming",
    "/programs/summer-camps",
    "/programs/summer-camps/view",
    "/programs/summer-camps/register",
    "/programs/workforce-development",
    "/programs/robotics",
    "/programs/professional-development",
    "/blog",
    "/contact",
    "/get-involved",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "/" ? "weekly" : "monthly",
    priority: route === "/" ? 1 : route === "/programs" ? 0.9 : 0.7,
  }));
}
