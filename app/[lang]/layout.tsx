import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import "../fix.css";
import "../fix2.css";
import "../fix3.css";
import "../fix6.css";
import "../fix8.css";
import "../fix13.css";
import "../fix16.css";
import "../fix22.css";
import "../fix24.css";
import "../fix25.css";
import "../fix27.css";
import "../fix28.css";
import "../fix29.css";
import { ApplyProvider } from "@/components/Apply";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Assistant, Notice } from "@/components/Extras";
import { JsonLd } from "@/components/ui";
import { dl } from "@/lib/data";
import { LANGS, SITE, isLang, t, type Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { OG_HOST } from "@/lib/seo";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#ffffff" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang: raw } = await params;
  const lang: Lang = isLang(raw) ? raw : "uz";
  return {
    metadataBase: new URL(SITE),
    title: { default: tx(lang, "FSA — Franshiza Standartlari Assotsiatsiyasi | Toshkent"), template: "%s — FSA" },
    description: tx(lang, "FSA — franshizalarning mustaqil reytingi va standarti. 10 ta ochiq mezon, 100 ballik baholash, sertifikatlash va Oʻzbekiston franshiza bozori tadqiqoti."),
    alternates: { canonical: `/${lang}`, languages: { uz: "/uz", ru: "/ru", en: "/en", "x-default": "/uz" } },
    openGraph: { type: "website", siteName: "FSA.UZ", locale: { uz: "uz_UZ", ru: "ru_RU", en: "en_US" }[lang], images: [{ url: `${OG_HOST}/og/og-${lang}.png`, width: 1200, height: 630, alt: "FSA — Franchise Standards Association of Uzbekistan" }] },
    twitter: { card: "summary_large_image", images: [`${OG_HOST}/og/og-${lang}.png`] },
    icons: { icon: "/icon.svg", apple: "/apple-icon.png" },
  };
}

const themeScript = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__fsaMotion)document.documentElement.classList.add("mo-off")},3000);document.documentElement.dataset.theme="light";try{localStorage.removeItem("fsa-theme")}catch(e){}`;

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <html lang={lang} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Manrope:wght@200;300;400;500;600;700;800&display=swap" rel="stylesheet" />
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@type": "Organization",
            name: tx(lang, "FSA — Franshiza Standartlari Assotsiatsiyasi"),
            alternateName: "Franchise Standards Association of Uzbekistan",
            url: SITE,
            email: dl(lang).CONTACT.email,
            telephone: dl(lang).CONTACT.phone,
            address: { "@type": "PostalAddress", streetAddress: t(lang, "addr"), addressLocality: "Tashkent", addressCountry: "UZ" },
            hasMap: dl(lang).CONTACT.mapHref,
            founder: { "@type": "Person", name: tx(lang, "Jurabek Kulnazarov") },
            sameAs: dl(lang).CONTACT.social.map((s) => s[2]),
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">{lang === "ru" ? "К содержимому" : lang === "en" ? "Skip to content" : tx(lang, "Asosiy qismga oʻtish")}</a>
        <ApplyProvider lang={lang}>
          <Motion />
          <Notice lang={lang} />
          <Header lang={lang} />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer lang={lang} />
          <Assistant lang={lang} />
        </ApplyProvider>
      </body>
    </html>
  );
}
