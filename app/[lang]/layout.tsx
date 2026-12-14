import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import "../globals.css";
import "../fix.css";
import "../fix2.css";
import "../fix3.css";
import "../fix6.css";
import { ApplyProvider } from "@/components/Apply";
import { CompareBar, CompareProvider } from "@/components/Compare";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Motion } from "@/components/Motion";
import { Assistant, Notice } from "@/components/Extras";
import { JsonLd } from "@/components/ui";
import { CONTACT } from "@/lib/data";
import { LANGS, SITE, isLang, t } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.map((lang) => ({ lang }));
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#111111" },
  ],
};

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }): Promise<Metadata> {
  const { lang } = await params;
  return {
    metadataBase: new URL(SITE),
    title: { default: "FSA — Franshiza Standartlari Assotsiatsiyasi | Toshkent", template: "%s — FSA" },
    description: "FSA — franshizalarning mustaqil reytingi va standarti. 10 ta ochiq mezon, 100 ballik baholash, sertifikatlash va O'zbekiston franshiza bozori tadqiqoti.",
    alternates: { canonical: `/${lang}`, languages: { uz: "/uz", ru: "/ru", en: "/en", "x-default": "/uz" } },
    openGraph: { type: "website", siteName: "FSA.UZ", locale: lang },
    icons: { icon: "/icon.svg" },
  };
}

const themeScript = `document.documentElement.classList.add("js");setTimeout(function(){if(!window.__fsaMotion)document.documentElement.classList.add("mo-off")},3000);try{var m=localStorage.getItem("fsa-theme");if(m){document.documentElement.dataset.theme=m==="dark"?"dark":"light"}}catch(e){}`;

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
            name: "FSA — Franshiza Standartlari Assotsiatsiyasi",
            alternateName: "Franchise Standards Association of Uzbekistan",
            url: SITE,
            email: CONTACT.email,
            telephone: CONTACT.phone,
            founder: { "@type": "Person", name: "Jurabek Kulnazarov" },
            sameAs: CONTACT.social.map((s) => s[2]),
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">{lang === "ru" ? "К содержимому" : lang === "en" ? "Skip to content" : "Asosiy qismga o'tish"}</a>
        <ApplyProvider lang={lang}>
          <CompareProvider>
            <Motion />
            <Notice lang={lang} />
            <Header lang={lang} />
            <main id="main" tabIndex={-1}>{children}</main>
            <Footer lang={lang} />
            <CompareBar lang={lang} label={t(lang, "compare")} />
            <Assistant lang={lang} />
          </CompareProvider>
        </ApplyProvider>
      </body>
    </html>
  );
}
