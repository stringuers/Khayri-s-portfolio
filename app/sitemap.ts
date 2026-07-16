import type { MetadataRoute } from "next";
import { programs } from "@/lib/content";
import { locales } from "@/lib/i18n";

const staticPaths = ["", "/about", "/programs", "/results", "/gallery", "/pricing", "/booking", "/checkout", "/contact", "/insights", "/legal/privacy", "/legal/terms", "/legal/refund"];

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://killaperformance.com";
  const programPaths = programs.map((program) => `/programs/${program.slug}`);
  return locales.flatMap((locale) =>
    [...staticPaths, ...programPaths].map((path) => ({
      url: `${base}/${locale}${path}`,
      lastModified: new Date("2026-07-14"),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : path.includes("booking") ? 0.9 : 0.7,
    })),
  );
}
