import type { MetadataRoute } from "next";
import { FRANCHISES, NEWS, NEWS_LIVE, RESEARCH } from "@/lib/data";
import { LANGS, SITE } from "@/lib/i18n";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["", "/rating", "/standards", "/research", `/research/${RESEARCH.year}`, "/services", "/membership", ...(NEWS_LIVE ? ["/news"] : []), "/about", "/contact", "/verify", "/check", "/independence", "/privacy",
    ...FRANCHISES.map((f) => `/rating/${f.id}`), ...(NEWS_LIVE ? NEWS.map((n) => `/news/${n.s}`) : [])];
  return paths.flatMap((p) => LANGS.map((l) => ({
    url: `${SITE}/${l}${p}`,
    alternates: { languages: Object.fromEntries(LANGS.map((x) => [x, `${SITE}/${x}${p}`])) },
    changeFrequency: p.startsWith("/news") || p === "" ? "weekly" as const : "monthly" as const,
    priority: p === "" ? 1 : p === "/rating" ? 0.9 : 0.7,
  })));
}
