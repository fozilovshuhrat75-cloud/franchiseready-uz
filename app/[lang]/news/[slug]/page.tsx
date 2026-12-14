import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Share } from "@/components/Client";
import { Crumb, JsonLd, PostCard, Thumb, TrnNotice } from "@/components/ui";
import { NEWS } from "@/lib/data";
import { LANGS, SITE, type Lang, fmtDate, t } from "@/lib/i18n";

export const dynamicParams = false;
export function generateStaticParams() {
  return LANGS.flatMap((lang) => NEWS.map((n) => ({ lang, slug: n.s })));
}
export async function generateMetadata({ params }: { params: Promise<{ lang: Lang; slug: string }> }): Promise<Metadata> {
  const { lang, slug } = await params;
  const n = NEWS.find((x) => x.s === slug);
  if (!n) return {};
  return { title: n.t, description: n.x, alternates: { canonical: `/${lang}/news/${n.s}` }, openGraph: { type: "article", title: n.t, description: n.x, publishedTime: n.d } };
}

export default async function Article({ params }: { params: Promise<{ lang: Lang; slug: string }> }) {
  const { lang, slug } = await params;
  const n = NEWS.find((x) => x.s === slug);
  if (!n) notFound();
  const rel = [...NEWS.filter((x) => x !== n && x.c === n.c), ...NEWS.filter((x) => x !== n && x.c !== n.c)].slice(0, 3);
  return (
    <>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: n.t, description: n.x, datePublished: n.d, author: { "@type": "Organization", name: "FSA" }, publisher: { "@type": "Organization", name: "FSA" }, mainEntityOfPage: `${SITE}/${lang}/news/${n.s}` }} />
      <TrnNotice lang={lang} />
      <section className="ph-h"><div className="w">
        <Crumb lang={lang} trail={[[t(lang, "news"), "/news"], [n.t]]} />
        <div className="meta" style={{ marginBottom: 16 }}><span className={`chip${n.c === "events" ? " o" : ""}`}>{t(lang, `c${n.c}` as "cnews")}</span><time dateTime={n.d}>{fmtDate(lang, n.d)}</time><span>· 4 daqiqa</span></div>
        <h1 style={{ maxWidth: "22ch" }}>{n.t}</h1><p className="lead">{n.x}</p>
      </div></section>
      <section className="band"><div className="w"><article className="art-b">
        <div className="post"><div className="thumb" style={{ aspectRatio: "16/8" }}><Thumb h={n.h} /></div></div>
        <p style={{ marginTop: 28 }}>Bu — maqola sahifasining namunasi. Haqiqiy matn CMS orqali qo&apos;shiladi: muharrir sarlavha, rasm, kategoriya va nashr sanasini belgilaydi, matnni 3 tilda kiritadi.</p>
        <h2>Asosiy fikrlar</h2>
        <p>Maqola ichida rasmlar, iqtiboslar, jadvallar va YouTube video joylash mumkin. Har bir maqola uchun alohida SEO sarlavha, tavsif va OG-rasm belgilanadi.</p>
        <div className="vid" role="img" aria-label="YouTube video joyi"><span className="play" /><small>YouTube video shu yerda joylashadi</small></div>
        <div style={{ borderTop: "1px solid var(--line)", paddingTop: 22, marginTop: 32 }}><b style={{ display: "block", marginBottom: 12 }}>{t(lang, "share")}</b><Share title={n.t} path={`/${lang}/news/${n.s}`} /></div>
      </article></div></section>
      <section className="band soft"><div className="w"><div className="sh"><h2>{t(lang, "related")}</h2></div>
        <div className="news">{rel.map((x, i) => <PostCard key={x.s} n={x} i={i} lang={lang} />)}</div></div></section>
    </>
  );
}
