import type { Lang } from "./i18n";

/** canonical + hreflang links for a page path ("" for home, "/about" etc.) */
export function alt(lang: Lang, path = "") {
  return { canonical: `/${lang}${path}`, languages: { uz: `/uz${path}`, ru: `/ru${path}`, en: `/en${path}`, "x-default": `/uz${path}` } };
}

/* Link-preview images are served from the Vercel host, which always answers, so Telegram and
   other apps show the picture even while fsa.uz DNS still points to the old hosting. */
export const OG_HOST = "https://fsa-uz.vercel.app";
