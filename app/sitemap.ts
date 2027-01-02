import type { MetadataRoute } from "next";

export const dynamic = "force-static";
import { site } from "@/lib/site";
import { articles } from "@/content/articles";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: "2026-10-06", changeFrequency: "weekly", priority: 1.0 },
    { url: `${base}/kosodate/`, lastModified: "2026-10-06", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kosodate/photo/`, lastModified: "2026-10-04", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/kosodate/english/`, lastModified: "2026-10-06", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/christmas/`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/omisoka/`, lastModified: "2026-12-07", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/shogatsu/`, lastModified: "2026-12-08", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/setsubun/`, lastModified: "2026-12-14", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/valentine/`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/gyouji/hinamatsuri/`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/about/`, lastModified: "2026-10-04", changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/privacy/`, lastModified: "2026-10-04", changeFrequency: "yearly", priority: 0.3 },
  ];

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/${a.category}/${a.theme}/guide/${a.slug}/`,
    lastModified: a.updatedAt,
    changeFrequency: "monthly" as const,
    priority: 0.9,
  }));

  // /lp/ routes are excluded from the sitemap intentionally
  return [...staticRoutes, ...articleRoutes];
}
