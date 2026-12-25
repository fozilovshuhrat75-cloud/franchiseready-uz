"use client";
import "@/app/fix12.css";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { TELEGRAM_LIVE, dl, fnum, type NewsItem } from "@/lib/data";
import { type Lang, fmtDate, t } from "@/lib/i18n";
import { tx } from "@/lib/tx";
import { Thumb } from "./ui";

type Cat = "all" | NewsItem["c"];
const CATS: Cat[] = ["all", "news", "articles", "events"];
const MON: Record<Lang, string[]> = {
  uz: ["yan", "fev", "mar", "apr", "may", "iyun", "iyul", "avg", "sen", "okt", "noy", "dek"],
  ru: ["янв", "фев", "мар", "апр", "мая", "июн", "июл", "авг", "сен", "окт", "ноя", "дек"],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};
const DAY = 864e5;
const dnum = (iso: string) => Date.UTC(+iso.slice(0, 4), +iso.slice(5, 7) - 1, +iso.slice(8, 10));
const todayIso = () => {
  const d = new Date(Date.now() + 5 * 36e5); // Tashkent, UTC+5
  return d.toISOString().slice(0, 10);
};
const fmtViews = (v = 0) => (v >= 1000 ? `${(v / 1000).toFixed(1).replace(".0", "")}k` : String(v));
const href = (lang: Lang, n: NewsItem) => `/${lang}/news/${n.s}`;

function dayLabel(lang: Lang, iso: string, today: string) {
  const diff = Math.round((dnum(today) - dnum(iso)) / DAY);
  if (diff === 0) return tx(lang, "Bugun");
  if (diff === 1) return tx(lang, "Kecha");
  return fmtDate(lang, iso);
}

function Pic({ n, i = 0 }: { n: NewsItem; i?: number }) {
  return n.img ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`/img/ph/${n.img}.webp`} alt="" loading="lazy" decoding="async" />
  ) : (
    <Thumb h={n.h} i={i} />
  );
}

function Rub({ lang, n, onPick }: { lang: Lang; n: NewsItem; onPick: (r: string) => void }) {
  if (!n.r) return null;
  return (
    <button type="button" className="nw-rub" onClick={(e) => { e.preventDefault(); onPick(n.r!); }}>
      {tx(lang, n.r)}
    </button>
  );
}

export function NewsHub({ lang, built }: { lang: Lang; built: string }) {
  const all = dl(lang).NEWS;
  const [today, setToday] = useState(built);
  const [cat, setCat] = useState<Cat>("all");
  const [rub, setRub] = useState<string | null>(null);
  const [n, setN] = useState(8);
  useEffect(() => {
    setToday(todayIso());
    const p = new URLSearchParams(location.search);
    const c = p.get("c") as Cat | null;
    if (c && CATS.includes(c)) setCat(c);
    const r = p.get("r");
    if (r) setRub(r);
  }, []);
  useEffect(() => {
    const p = new URLSearchParams();
    if (cat !== "all") p.set("c", cat);
    if (rub) p.set("r", rub);
    history.replaceState(null, "", location.pathname + (p.size ? "?" + p : ""));
  }, [cat, rub]);

  const published = useMemo(
    () => all.filter((x) => !(x.c === "events" && x.d > today)).sort((a, b) => (b.d + (b.tm ?? "")).localeCompare(a.d + (a.tm ?? ""))),
    [all, today],
  );
  const upcoming = useMemo(() => all.filter((x) => x.c === "events" && x.d >= today).sort((a, b) => a.d.localeCompare(b.d)), [all, today]);
  const popular = useMemo(() => [...all].sort((a, b) => (b.v ?? 0) - (a.v ?? 0)).slice(0, 5), [all]);
  const rubs = useMemo(() => [...new Set(all.map((x) => x.r).filter(Boolean) as string[])], [all]);

  const filtered = cat === "all" && !rub;
  const pool = (cat === "events" ? [...upcoming, ...published.filter((x) => x.c === "events")] : published).filter(
    (x) => (cat === "all" || x.c === cat) && (!rub || x.r === rub),
  );
  const lead = filtered ? published.filter((x) => x.img).slice(0, 5) : [];
  const feed = filtered ? published.filter((x) => !lead.includes(x)) : pool;
  const shown = feed.slice(0, n);
  const groups: [string, NewsItem[]][] = [];
  for (const x of shown) {
    const k = x.d > today ? tx(lang, "Kelgusi tadbirlar") : dayLabel(lang, x.d, today);
    const g = groups.find((y) => y[0] === k);
    if (g) g[1].push(x); else groups.push([k, [x]]);
  }
  const pick = (r: string) => { setRub(r); setCat("all"); setN(8); window.scrollTo({ top: 0, behavior: "smooth" }); };
  const [L0, ...Ls] = lead;
  const R = dl(lang).RESEARCH;

  return (
    <>
      <div className="nw-bar">
        <div className="nw-tabs" role="group" aria-label={tx(lang, "Kategoriya")}>
          {CATS.map((c) => (
            <button key={c} type="button" aria-pressed={cat === c && !rub} onClick={() => { setCat(c); setRub(null); setN(8); }}>
              {c === "all" ? t(lang, "all") : t(lang, `c${c}` as "cnews")}
            </button>
          ))}
        </div>
        <div className="nw-rubs" aria-label={tx(lang, "Rubrikalar")}>
          {rubs.map((r) => (
            <button key={r} type="button" aria-pressed={rub === r} onClick={() => { setRub(rub === r ? null : r); setN(8); }}>{tx(lang, r)}</button>
          ))}
        </div>
      </div>

      {L0 && (
        <div className="nw-top">
          <Link className="nw-lead" href={href(lang, L0)}>
            <div className="nw-img"><Pic n={L0} /></div>
            <div className="nw-lead-tx">
              <div className="nw-meta">{L0.r && <span className="nw-rub">{tx(lang, L0.r)}</span>}<time dateTime={L0.d}>{dayLabel(lang, L0.d, today)}, {L0.tm}</time></div>
              <h2>{L0.t}</h2>
              <p>{L0.x}</p>
            </div>
          </Link>
          <div className="nw-side">
            {Ls.map((x, i) => (
              <Link key={x.s} className="nw-sm" href={href(lang, x)}>
                <div className="nw-img"><Pic n={x} i={i} /></div>
                <div>
                  <div className="nw-meta">{x.r && <span className="nw-rub">{tx(lang, x.r)}</span>}<time dateTime={x.d}>{dayLabel(lang, x.d, today)}, {x.tm}</time></div>
                  <h3>{x.t}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      )}

      <div className="nw-grid">
        <div className="nw-feed">
          {rub && (
            <div className="nw-filter">
              <span>{tx(lang, "Rubrika")}: <b>{tx(lang, rub)}</b></span>
              <button type="button" onClick={() => setRub(null)}>{tx(lang, "Filtrlarni tozalash")} ×</button>
            </div>
          )}
          {groups.length === 0 && <p className="mut">{tx(lang, "Bu boʻlimda hozircha material yoʻq.")}</p>}
          {groups.map(([k, items]) => (
            <section key={k} className="nw-day">
              <h2 className="nw-dh">{k}</h2>
              {items.map((x, i) => (
                <article key={x.s} className={`nw-it${x.img ? "" : " nt"}`}>
                  <time className="nw-tm" dateTime={x.d}>{x.d > today ? fmtDate(lang, x.d) : x.tm}</time>
                  <div className="nw-body">
                    <div className="nw-meta"><Rub lang={lang} n={x} onPick={pick} /><span className={`nw-ty${x.r ? "" : " solo"}`}>{t(lang, `c${x.c}` as "cnews")}</span></div>
                    <h3><Link href={href(lang, x)}>{x.t}</Link></h3>
                    <p>{x.x}</p>
                    <div className="nw-foot"><span>{x.m ?? 3} {tx(lang, "daqiqa oʻqish")}</span>{x.v ? <span>· {fmtViews(x.v)} {tx(lang, "koʻrildi")}</span> : null}</div>
                  </div>
                  {x.img && <Link className="nw-th" href={href(lang, x)} tabIndex={-1} aria-hidden="true"><Pic n={x} i={i} /></Link>}
                </article>
              ))}
            </section>
          ))}
          {feed.length > n && (
            <div className="nw-more"><button className="btn b2" type="button" onClick={() => setN(n + 6)}>{t(lang, "showMore")}</button></div>
          )}
        </div>

        <aside className="nw-aside">
          <div className="nw-box nw-idx">
            <div className="nw-bh"><b>{tx(lang, "Bozor raqamlari")}</b>{" "}<small>FSA · {R.asOf}</small></div>
            <dl>
              {R.home.map(([v, suf, l]) => (
                <div key={l}><dt>{l}</dt><dd className="rs-num">{fnum(lang, v)}{suf}</dd></div>
              ))}
            </dl>
            <Link className="nw-bl" href={`/${lang}/research`}>{tx(lang, "Toʻliq tadqiqot →")}</Link>
          </div>

          <div className="nw-box">
            <div className="nw-bh"><b>{tx(lang, "Eng koʻp oʻqilgan")}</b></div>
            <ol className="nw-pop">
              {popular.map((x, i) => (
                <li key={x.s}><span>{i + 1}</span><Link href={href(lang, x)}>{x.t}</Link></li>
              ))}
            </ol>
          </div>

          {upcoming.length > 0 && (
            <div className="nw-box">
              <div className="nw-bh"><b>{tx(lang, "Tadbirlar kalendari")}</b></div>
              <ul className="nw-ev">
                {upcoming.slice(0, 4).map((x) => (
                  <li key={x.s}>
                    <span className="nw-dt"><b>{+x.d.slice(8, 10)}</b>{" "}<small>{MON[lang][+x.d.slice(5, 7) - 1]}</small></span>
                    <Link href={href(lang, x)}>{x.t}<small>{x.tm} · {tx(lang, "Toshkent")}</small></Link>
                  </li>
                ))}
              </ul>
              <button type="button" className="nw-bl" onClick={() => { setCat("events"); setRub(null); window.scrollTo({ top: 0, behavior: "smooth" }); }}>{tx(lang, "Barcha tadbirlar →")}</button>
            </div>
          )}

          {TELEGRAM_LIVE && <a className="nw-box nw-tg" href={dl(lang).CONTACT.telegramHref} target="_blank" rel="noopener noreferrer">
            <b>{tx(lang, "Yangiliklarni Telegramda oling")}</b>
            <span>{tx(lang, "Reyting yangilanishlari va yangi maqolalar — birinchi boʻlib.")}</span>
            <em>{dl(lang).CONTACT.telegram} →</em>
          </a>}
        </aside>
      </div>
    </>
  );
}
