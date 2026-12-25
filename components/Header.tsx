"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LANGS, type Lang, t } from "@/lib/i18n";
import { Logo } from "./Logo";
import { useApply } from "./Apply";
import { tx } from "@/lib/tx";
import { NEWS_LIVE } from "@/lib/data";

/* Top navigation grouped by who the visitor is: fewer choices, clearer paths. */
type Item = { href: string; t: string; d: string };
type Group = { k: string; label: string; items: Item[] };
type Entry = Item | Group;
const isGroup = (e: Entry): e is Group => "items" in e;
const MENU: Entry[] = [
  { href: "/rating", t: "Reyting", d: "" },
  { k: "inv", label: "Franchayzilarga", items: [
    { href: "/rating", t: "Franshiza reytingi", d: "Ball, daraja va asosiy raqamlar" },
    { href: "/verify", t: "Sertifikatni tekshirish", d: "Brend nomi yoki raqami boʻyicha ochiq reyestr" },
    { href: "/check", t: "Bepul test va kalkulyator", d: "Qoplanish muddatini oʻzingiz hisoblang" },
    { href: "/services#list", t: "Tekshiruv chek-listi", d: "Franchayzi uchun bepul PDF" },
  ] },
  { k: "frz", label: "Franchayzorlarga", items: [
    { href: "/standards", t: "Standart va mezonlar", d: "10 mezon, 100 ball, darajalar" },
    { href: "/services", t: "Baholash va sertifikat", d: "10 boʻlim boʻyicha mustaqil baholash" },
    { href: "/membership", t: "Aʼzolik", d: "Franchayzor va franchayzilar uchun" },
  ] },
  { href: "/research", t: "Tadqiqot", d: "" },
  ...(NEWS_LIVE ? [{ href: "/news", t: "Yangiliklar", d: "" }] : []),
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
            <b>{tx(lang, i.t)}</b>{" "}<span>{tx(lang, i.d)}</span>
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
  const cur = (href: string) => rest === href || rest.startsWith(href + "/");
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
                <em aria-hidden="true">{String(n + 1).padStart(2, "0")}</em>{" "}{label}{" "}<span aria-hidden="true">→</span>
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
