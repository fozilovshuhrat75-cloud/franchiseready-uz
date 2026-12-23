import type { MetadataRoute } from "next";
import { SITE } from "@/lib/i18n";

export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", allow: "/", disallow: ["/api/", "/*/thanks"] }], sitemap: `${SITE}/sitemap.xml` };
}
