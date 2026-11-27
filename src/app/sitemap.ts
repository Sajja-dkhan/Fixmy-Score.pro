import type { MetadataRoute } from "next";

const BASE_URL = "https://fixmyscore.pro";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/credit-repair",
    "/services",
    "/business-solutions",
    "/how-it-works",
    "/pricing",
    "/faq",
    "/articles",
    "/about",
    "/contact",
  ];

  return routes.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date("2026-11-27"),
    changeFrequency: route === "" || route === "/pricing" || route === "/faq" ? "weekly" : "monthly",
    priority: route === "" ? 1.0 : route === "/pricing" || route === "/faq" ? 0.9 : 0.8,
  }));
}
