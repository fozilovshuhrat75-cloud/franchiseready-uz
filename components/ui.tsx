import Link from "next/link";
import { Fragment, type ReactNode } from "react";
import { type Franchise, levelOf, somRange, type NewsItem, dl } from "@/lib/data";
import { type Lang, t, fmtDate } from "@/lib/i18n";
import { tx, unit } from "@/lib/tx";

export const Crumb = ({ lang, trail }: { lang: Lang; trail: [string, string?][] }) => (
  <nav className="crumb" aria-label={tx(lang, "Breadcrumb")}>
    <Link href={`/${lang}`}>{t(lang, "home")}</Link>
    {trail.map(([label, href], i) => (
      <span key={i} style={{ display: "contents" }}>
        <span aria-hidden="true">/</span>
        {href ? <Link href={`/${lang}${href}`}>{label}</Link> : <span aria-current="page">{label}</span>}
      </span>
    ))}
  </nav>
);

export const Deco = () => (
  <svg className="deco" viewBox="0 0 340 340" aria-hidden="true">
    {[0, 1, 2, 3].map((k) => (
      <path key={k} d={`M${120 + k * 48} 340 L${300 + k * 48} 0 L${336 + k * 48} 0 L${156 + k * 48} 340Z`} fill="#FF5200" opacity={0.18 + k * 0.2} />
    ))}
  </svg>
);

/* Title split into masked words for the page-head entrance (CSS in app/fix13.css). */
export const Words = ({ text }: { text: string }) => (
  <>
    {text.split(" ").map((w, i, arr) => (
      <Fragment key={i}>
        <span className="wd" aria-hidden="true"><span style={{ ["--i" as string]: i }}>{w}</span></span>
        {i < arr.length - 1 ? " " : null}
      </Fragment>
    ))}
  </>
);

export const PageHead = ({ lang, title, lead, trail, children, cls }: { lang: Lang; title: string; lead?: string; trail?: [string, string?][]; children?: ReactNode; cls?: string }) => (
  <section className={`ph-h${cls ? " " + cls : ""}`}>
    <Deco />
    <div className="w">
      <Crumb lang={lang} trail={trail || [[title]]} />
      <h1 aria-label={title}><Words text={title} /></h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  </section>
);

// Pages are fully translated now; kept as a no-op so page imports stay valid.
export const TrnNotice = (_: { lang: Lang }) => null;

const IC: Record<string, ReactNode> = {
  cert: (<><path d="M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12Z" /><path d="M8.5 13.5 7 22l5-3 5 3-1.5-8.5" /></>),
  audit: (<><path d="M9 11l3 3 8-8" /><path d="M20 12v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h9" /></>),
  talk: <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2Z" />,
  search: (<><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></>),
  learn: (<><path d="M22 10 12 5 2 10l10 5 10-5Z" /><path d="M6 12v5c3 2 9 2 12 0v-5" /></>),
  chart: (<><path d="M3 3v18h18" /><path d="M8 17V9M13 17V5M18 17v-6" /></>),
};
export const Icon = ({ k }: { k: string }) => (
  <div className="ic">
    <svg viewBox="0 0 24 24" aria-hidden="true">{IC[k]}</svg>
  </div>
);

export const Ring = ({ f, xl }: { f: Franchise; xl?: boolean }) => (
  <span className={`ring g${f.gk}${xl ? " xl" : ""}`} style={{ ["--p" as string]: f.sc }} aria-label={`${f.sc} / 100`}>
    <b>
      {f.sc}
      {xl && <small>/ 100</small>}
    </b>
  </span>
);

export const Grade = ({ f, lang }: { f: Franchise; lang: Lang }) => (
  <span className={`gr g${f.gk}`}>{`${f.g} · ${levelOf(f, lang).n}`}</span>
);

export const BrandCard = ({ f, lang, rank }: { f: Franchise; lang: Lang; rank?: number }) => (
  <article className="card fc">
    <Link className="cover" href={`/${lang}/rating/${f.id}`} aria-label={f.n} />
    {rank ? <span className={`rk-n${rank <= 3 ? " top" : ""}`} aria-label={`#${rank}`}>#{rank}</span> : null}
    <div className="top">
      <span className="blogo">{f.ini}</span>
      <div>
        <h3>{f.n}</h3>
        <p><span className="sec">{f.s}</span>{" "}<span className="city">{f.c}</span></p>
      </div>
      <Ring f={f} />
    </div>
    <div className="fm">
      <div><span>{tx(lang, "Investitsiya")}</span>{" "}<b>{somRange(f.inv, lang)}</b></div>
      <div><span>{tx(lang, "Qoplanish")}</span>{" "}<b>{f.pay} {unit(lang, "mo")}</b></div>
      <div><span>{tx(lang, "Nuqtalar")}</span>{" "}<b>{f.loc}</b></div>
    </div>
    <div className="ft2">
      <Grade f={f} lang={lang} />
    </div>
  </article>
);

export const Thumb = ({ h, i = 0 }: { h: number; i?: number }) => (
  <svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
    <rect width="400" height="250" fill={i % 2 ? "#171717" : "#262624"} />
    {[0, 1, 2, 3, 4].map((k) => (
      <path key={k} d={`M${180 + k * 46} 250 L${330 + k * 46} 0 L${376 + k * 46} 0 L${226 + k * 46} 250Z`} fill={`hsl(${h} 100% ${28 + k * 7}%)`} />
    ))}
  </svg>
);

export const PostCard = ({ n, i, lang }: { n: NewsItem; i: number; lang: Lang }) => (
  <Link className="post" href={`/${lang}/news/${n.s}`}>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <div className="thumb">{n.img ? <img src={`/img/ph/${n.img}.webp`} alt="" loading="lazy" /> : <Thumb h={n.h} i={i} />}</div>
    <div className="meta">
      <span className={`chip${n.c === "events" ? " o" : ""}`}>{t(lang, `c${n.c}` as "cnews")}</span>
      <time dateTime={n.d}>{fmtDate(lang, n.d)}</time>
    </div>
    <h3>{n.t}</h3>
    <p className="mut" style={{ margin: 0 }}>{n.x}</p>
  </Link>
);

/* The score warning under every published score (bek's edit list, 2026-12-25). date = ISO day of the evaluation */
/** Direction of the levels: people often read "1" as the best, so every list of levels carries this line. */
export const LevelScale = ({ lang }: { lang: Lang }) => (
  <p className="lvs">
    <b className="gC">F1</b> <i aria-hidden="true">→</i> <b className="gB">F2</b> <i aria-hidden="true">→</i> <b className="gA">F3</b> <span>— {tx(lang, "eng yuqori")}</span>
  </p>
);

export const ScoreNote = ({ lang, date }: { lang: Lang; date?: string }) => {
  const d = date && fmtDate(lang, date);
  const law = tx(lang, "Bu daromad kafolati yoki investitsiya tavsiyasi emas.");
  return (
    <p className="sc-note">
      <i aria-hidden="true">i</i>
      <span>{d ? { uz: `Baho ${d} holatiga koʻra berilgan.`, ru: `Оценка дана по состоянию на ${d}.`, en: `Score given as of ${d}.` }[lang] : tx(lang, "Har bir baho yonida baholangan sana koʻrsatiladi.")} {law}</span>
    </p>
  );
};

export const Note = ({ children }: { children: ReactNode }) => <p className="note">{children}</p>;

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
