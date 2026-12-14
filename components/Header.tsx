"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang, t } from "@/lib/i18n";
import { Logo } from "./Logo";
import { useApply } from "./Apply";
import { tx } from "@/lib/tx";

type Mode = "light" | "dark";
const ML = { light: "themeLight", dark: "themeDark" } as const;

function currentMode(): Mode {
  const r = document.documentElement;
  if (r.classList.contains("tong")) {
    r.classList.remove("tong");
    r.dataset.theme = "light";
    try { localStorage.setItem("fsa-theme", "light"); } catch {}
    return "light";
  }
  const d = r.dataset.theme;
  if (d === "dark" || d === "light") return d;
  return matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

function ThemeToggle({ lang }: { lang: Lang }) {
  const [mode, setMode] = useState<Mode | null>(null);
  useEffect(() => setMode(currentMode()), []);
  const next: Mode = mode === "dark" ? "light" : "dark";
  const apply = () => {
    const r = document.documentElement;
    r.classList.remove("tong");
    r.dataset.theme = next;
    try { localStorage.setItem("fsa-theme", next); } catch {}
    setMode(next);
  };
  return (
    <button className="thm" type="button" data-m={mode === "dark" ? "dark" : "morning"} onClick={apply} aria-label={`${t(lang, ML[next])}`} title={`${t(lang, ML[next])}`}>
      <svg className="rise" viewBox="0 0 24 24"><path d="M2 18h20M5 22h14M7 18a5 5 0 0 1 10 0M12 2v4M4.9 8.9l1.4 1.4M19.1 8.9l-1.4 1.4M9 5l3-3 3 3" /></svg>
      <svg className="moon" viewBox="0 0 24 24"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" /></svg>
      <svg className="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4.5" /><path d="M12 1.5v3M12 19.5v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M1.5 12h3M19.5 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" /></svg>
      <span>{t(lang, ML[next])}</span>
    </button>
  );
}


/* Top navigation grouped by who the visitor is: fewer choices, clearer paths. */
type Item = { href: string; t: string; d: string };
type Group = { k: string; label: string; items: Item[] };
type Entry = Item | Group;
const isGroup = (e: Entry): e is Group => "items" in e;
const MENU: Entry[] = [
  { href: "/rating", t: "Reyting", d: "" },
  { k: "inv", label: "Investorlarga", items: [
    { href: "/rating", t: "Franşiza reytingi", d: "Ball, daraja va asosiy raqamlar" },
    { href: "/check", t: "Bepul test va kalkulyator", d: "Qoplaniş muddatini özingiz hisoblang" },
    { href: "/compare", t: "Soliştiriş", d: "3 tagaça franşizani yonma-yon" },
    { href: "/services", t: "Ekspert tekşiruvi", d: "Sotib olişdan oldin mustaqil xulosa" },
  ] },
  { k: "frz", label: "Françayzerlarga", items: [
    { href: "/standards", t: "Standart va mezonlar", d: "10 mezon, 100 ball, darajalar" },
    { href: "/services", t: "Baholaş va sertifikat", d: "Audit, konsultatsiya, taʼlim" },
    { href: "/membership", t: "Aʼzolik", d: "Françayzer, investor va hamkorlar uçun" },
  ] },
  { href: "/research", t: "Tadqiqot", d: "" },
  { href: "/news", t: "Yangiliklar", d: "" },
  { href: "/about", t: "Biz haqimizda", d: "" },
];

function Drop({ g, lang, cur, open, setOpen, active }: { g: Group; lang: Lang; cur: (h: string) => boolean; open: boolean; setOpen: (k: string | null) => void; active: boolean }) {
  const t0 = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enter = () => { if (t0.current) clearTimeout(t0.current); setOpen(g.k); };
  const leave = () => { t0.current = setTimeout(() => setOpen(null), 140); };
  return (
    <div className={`dd${open ? " on" : ""}`} onMouseEnter={enter} onMouseLeave={leave}>
      <button type="button" className={active ? "act" : undefined} aria-expanded={open} aria-controls={`dd-${g.k}`} onClick={() => setOpen(open ? null : g.k)}>
        {tx(lang, g.label)}<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M3 4.5 6 7.5 9 4.5" /></svg>
      </button>
      <div className="dd-p" id={`dd-${g.k}`} hidden={!open}>
        {g.items.map((i) => (
          <Link key={i.href + i.t} href={`/${lang}${i.href}`} onClick={() => setOpen(null)} aria-current={cur(i.href) ? "page" : undefined}>
            <b>{tx(lang, i.t)}</b><span>{tx(lang, i.d)}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}

export function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const rest = path.replace(/^\/(uz|ru|en)/, "") || "";
  const [open, setOpen] = useState(false);
  const [dd, setDd] = useState<string | null>(null);
  const apply = useApply();
  useEffect(() => { setOpen(false); setDd(null); }, [path]);
  useEffect(() => {
    if (!dd) return;
    const k = (e: KeyboardEvent) => e.key === "Escape" && setDd(null);
    const c = (e: MouseEvent) => { if (!(e.target as HTMLElement).closest(".dd")) setDd(null); };
    addEventListener("keydown", k); addEventListener("click", c);
    return () => { removeEventListener("keydown", k); removeEventListener("click", c); };
  }, [dd]);
  useEffect(() => { document.documentElement.classList.toggle("menu-open", open); }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  const cur = (href: string) => rest === href || rest.startsWith(href + "/") || (href === "/rating" && rest === "/compare");
  // Only one item may look active: a direct link wins, otherwise the first group that holds the page.
  const topHit = MENU.some((e) => !isGroup(e) && cur(e.href));
  const actGroup = topHit ? null : (MENU.find((e) => isGroup(e) && e.items.some((i) => cur(i.href))) as Group | undefined)?.k ?? null;
  return (
    <>
      <header>
        <div className="w hd">
          <Link className="logo" href={`/${lang}`} aria-label="FSA.UZ"><Logo /></Link>
          <nav className="main" aria-label={t(lang, "menu")}>
            {MENU.map((e) => isGroup(e)
              ? <Drop key={e.k} g={e} lang={lang} cur={cur} open={dd === e.k} setOpen={setDd} active={actGroup === e.k} />
              : <Link key={e.href} href={`/${lang}${e.href}`} aria-current={cur(e.href) ? "page" : undefined}>{tx(lang, e.t)}</Link>)}
          </nav>
          <ThemeToggle lang={lang} />
          <div className="lang" role="group" aria-label={tx(lang, "Til")}>
            {(["en", "uz", "ru"] as const).filter((l) => LANGS.includes(l)).map((l) => (
              <Link key={l} href={`/${l}${rest}`} hrefLang={l} aria-current={l === lang ? "true" : undefined}>{l.toUpperCase()}</Link>
            ))}
          </div>
          <button className="btn b1 cta" type="button" onClick={() => apply({ source: "Header" })}>{t(lang, "apply")}</button>
          <button className="burger" type="button" aria-label={t(lang, "menu")} aria-expanded={open} aria-controls="mnav" onClick={() => setOpen(!open)}>
            <span /><span /><span />
          </button>
        </div>
      </header>
      <div className={`mnav${open ? " open" : ""}`} id="mnav">
        {(() => {
          let i = 0;
          const row = (href: string, label: string) => {
            const n = i++;
            return (
              <Link key={href + label} href={`/${lang}${href}`} style={{ ["--i" as string]: n }} aria-current={(href ? cur(href) : path === `/${lang}`) ? "page" : undefined}>
                <em aria-hidden="true">{String(n + 1).padStart(2, "0")}</em>{label}<span aria-hidden="true">→</span>
              </Link>
            );
          };
          return (
            <>
              {row("", t(lang, "home"))}
              {MENU.map((e) => isGroup(e) ? (
                <div key={e.k} className="mgrp">
                  <div className="mgrp-h" style={{ ["--i" as string]: i }}>{tx(lang, e.label)}</div>
                  {e.items.map((x) => row(x.href, tx(lang, x.t)))}
                </div>
              ) : e.href === "/rating" ? null : row(e.href, tx(lang, e.t)))}
              {row("/contact", t(lang, "contact"))}
            </>
          );
        })()}
        <button className="btn b1 arrow" style={{ ["--i" as string]: 14 }} type="button" onClick={() => { setOpen(false); apply({ source: tx(lang, "Mobil menyu") }); }}>{t(lang, "apply")}</button>
      </div>
    </>
  );
}
