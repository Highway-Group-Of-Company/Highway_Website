import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { href, locales } from "@/i18n/config";

/**
 * Every public page. Add new routes here and they appear in sitemap.xml in both languages.
 * Priorities are relative hints only; `lastModified` is intentionally omitted until a real
 * per-page edit date is available (search engines ignore dates that are always "now").
 */
const routes: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/products", priority: 0.9 },
  { path: "/branches", priority: 0.9 },
  { path: "/contact", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/brands", priority: 0.7 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.flatMap(({ path, priority }) => {
    const languages = {
      ...Object.fromEntries(locales.map((l) => [l, `${site.url}${href(l, path)}`])),
      "x-default": `${site.url}${href("en", path)}`,
    };
    return locales.map((l) => ({
      url: `${site.url}${href(l, path)}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: { languages },
    }));
  });
}
