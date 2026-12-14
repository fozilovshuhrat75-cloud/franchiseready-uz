"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LANGS, NAV, type Lang, t } from "@/lib/i18n";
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

export function Header({ lang }: { lang: Lang }) {
  const path = usePathname();
  const rest = path.replace(/^\/(uz|ru|en)/, "") || "";
  const [open, setOpen] = useState(false);
  const apply = useApply();
  useEffect(() => setOpen(false), [path]);
  useEffect(() => { document.documentElement.classList.toggle("menu-open", open); }, [open]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const k = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  const cur = (href: string) => rest === href || rest.startsWith(href + "/") || (href === "/rating" && rest === "/compare");
  return (
    <>
      <header>
        <div className="w hd">
          <Link className="logo" href={`/${lang}`} aria-label="FSA.UZ"><Logo /></Link>
          <nav className="main" aria-label={t(lang, "menu")}>
            {NAV.map((n) => (
              <Link key={n.href} href={`/${lang}${n.href}`} aria-current={cur(n.href) ? "page" : undefined}>{t(lang, n.short || n.k)}</Link>
            ))}
          </nav>
          <ThemeToggle lang={lang} />
          <div className="lang" role="group" aria-label={tx(lang, "Til")}>
            {LANGS.map((l) => (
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
        {[{ k: "home" as const, href: "" }, ...NAV, { k: "check" as const, href: "/check" }].map((n, i) => (
          <Link key={n.href} href={`/${lang}${n.href}`} style={{ ["--i" as string]: i }} aria-current={(n.href ? cur(n.href) : path === `/${lang}`) ? "page" : undefined}>
            <em aria-hidden="true">{String(i + 1).padStart(2, "0")}</em>{t(lang, n.k)}<span aria-hidden="true">→</span>
          </Link>
        ))}
        <button className="btn b1 arrow" style={{ ["--i" as string]: 11 }} type="button" onClick={() => { setOpen(false); apply({ source: tx(lang, "Mobil menyu") }); }}>{t(lang, "apply")}</button>
      </div>
    </>
  );
}
