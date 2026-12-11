import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/site";
import { enabledActivities } from "@/data/activities";
import { packages } from "@/data/packages";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const staticRoutes = [
    "",
    "/winter-courses",
    "/about",
    "/team",
    "/activities",
    "/packages",
    "/ski-school",
    "/equipment-rental",
    "/gallery",
    "/reviews",
    "/contact",
    "/cancellation-policy",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const entries: MetadataRoute.Sitemap = staticRoutes.map((route) => ({
    url: `${siteConfig.domain}${route}`,
    lastModified: now,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.8,
  }));

  for (const act of enabledActivities) {
    entries.push({
      url: `${siteConfig.domain}/activities/${act.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.7,
    });
  }

  for (const pkg of packages) {
    entries.push({
      url: `${siteConfig.domain}/packages/${pkg.slug}`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.85,
    });
  }

  return entries;
}
