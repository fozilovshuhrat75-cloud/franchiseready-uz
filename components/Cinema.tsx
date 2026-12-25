"use client";
import Link from "next/link";
import { Fragment, useEffect, useRef, useState } from "react";
import "@/app/fix5.css";
import { tx, unit } from "@/lib/tx";
import type { Lang } from "@/lib/i18n";

/* progress (0..1) of an element passing through the viewport */
function useProgress(ref: React.RefObject<HTMLElement | null>, mode: "through" | "sticky" = "through") {
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setP(1); return; }
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const vh = innerHeight;
      const v = mode === "sticky"
        ? -r.top / Math.max(1, r.height - vh)
        : (vh * 0.85 - r.top) / (r.height + vh * 0.35);
      setP(Math.max(0, Math.min(1, v)));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(calc); };
    calc();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { removeEventListener("scroll", on); removeEventListener("resize", on); cancelAnimationFrame(raf); };
  }, [ref, mode]);
  return p;
}

/* Muted looping background video: plays only on screen, poster only for reduced motion / data saver */
export function BgVideo({ src, poster, className }: { src: string; poster: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (!v || !src) return;
    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || nav.connection?.saveData) return;
    /* attach the file only when the section is about one screen away, so phones don't download
       every background video on page load; then play/pause while it is visible */
    const near = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); near.disconnect(); }
    }, { rootMargin: "100% 0px" });
    near.observe(v);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    return () => { near.disconnect(); io.disconnect(); };
  }, [src]);
  if (!src) return null;
  return (
    <video ref={ref} className={`bgv ${on ? "on" : ""} ${className || ""}`} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}>
      {on && <source src={src} type="video/mp4" />}
    </video>
  );
}

/* Manifest: words light up one by one while scrolling */
export function Manifest({ kick, text, accent, by, video, poster }: { kick: string; text: string; accent: number; by: string; video?: string; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref);
  const words = text.split(" ");
  // every word is fully lit by the time the quote reaches the middle of the screen
  const lit = Math.min(1, p / 0.5) * (words.length + 1);
  /* header turns dark while a cinematic section is under it */
  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const check = () => {
      raf = 0;
      const hit = Array.from(document.querySelectorAll(".cx")).some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= 40 && r.bottom > 40;
      });
      root.classList.toggle("cx-on", hit);
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(check); };
    check();
    addEventListener("scroll", on, { passive: true });
    return () => { removeEventListener("scroll", on); cancelAnimationFrame(raf); root.classList.remove("cx-on"); };
  }, []);
  return (
    <section ref={ref} className="cx mf" aria-label="FSA">
      {video && <BgVideo src={video} poster={poster || ""} className="mf-vid" />}
      <div className="mf-in">
        <div className="cx-eb">{kick}</div>
        <p className="mf-t">
          {words.map((w, i) => {
            const k = Math.max(0, Math.min(1, lit - i));
            return (
              <Fragment key={i}>
                <span className={i >= words.length - accent ? "ac" : undefined} style={{ "--k": k } as React.CSSProperties}>{w}</span>{" "}
              </Fragment>
            );
          })}
        </p>
        <div className="mf-by"><i />{by}</div>
      </div>
    </section>
  );
}

export type Chapter = { t: string; p: string; v: "doc" | "fin" | "aud" | "score" | "cert"; alt: string; href: string; img?: string };

/* Key points shown as tags under each chapter's text */
const TAGS: Record<Chapter["v"], string[]> = {
  doc: ["Shartnoma", "P&L", "Franshiza paketi"],
  fin: ["Investitsiya", "Qoplanish", "Marja"],
  aud: ["Filiallarga tashrif", "Anonim suhbat", "Standartlar"],
  score: ["10 mezon", "100 ball", "Ochiq metodika"],
  cert: ["MOS-F1 · F2 · F3", "Yillik tekshiruv", "Onlayn tasdiq"],
};
const AUDIT = ["Standartlar kitobi", "Xodimlar oʻqitilgani", "Mahsulot sifati", "Kassa va hisobot", "Mijoz tajribasi"];
const BARS = [9, 8, 10, 7, 9, 8, 9, 10, 8, 9];
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));

/* Brand-built visuals for each chapter; lp (0..1) is how far the chapter has been scrolled */
function Vis({ v, lp, lang }: { v: Chapter["v"]; lp: number; lang: Lang }) {
  if (v === "doc") return (
    <div className="vz vz-doc" style={{ "--lp": lp } as React.CSSProperties}>
      {[0, 1, 2].map((i) => (
        <div key={i} className={`sheet s${i}`}><b /><i /><i className={lp > 0.35 ? "hl" : undefined} /><i /><i className="sh" /><i className={lp > 0.5 ? "hl" : undefined} /><i className="sh" /></div>
      ))}
      <div className={`stamp${lp > 0.55 ? " hit" : ""}`}><span>FSA</span>{" "}<small>{tx(lang, "tekshirildi")}</small></div>
      <div className={`vz-note${lp > 0.75 ? " on" : ""}`}><em>!</em>{tx(lang, "2 ta xavfli band belgilandi")}</div>
    </div>
  );
  if (v === "fin") return (
    <div className="vz vz-fin">
      <div className="fin-k"><small>{tx(lang, "Qoplanish")}</small>{" "}<b>{Math.round(18 * lp)} {unit(lang, "mo")}</b></div>
      <div className="fin-k r"><small>{tx(lang, "Marja")}</small>{" "}<b>{Math.round(24 * lp)}%</b></div>
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF5200" stopOpacity=".45" /><stop offset="1" stopColor="#FF5200" stopOpacity="0" /></linearGradient></defs>
        {[40, 90, 140, 190].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} />)}
        <path className="ar" d="M0 200 C60 190 90 170 130 150 S210 140 250 100 S330 60 400 30 L400 220 L0 220Z" fill="url(#fg)" style={{ opacity: lp }} />
        <path className="ln" d="M0 200 C60 190 90 170 130 150 S210 140 250 100 S330 60 400 30" pathLength={1000} style={{ strokeDashoffset: 1000 * (1 - lp) }} />
        <circle cx="250" cy="100" r="6" style={{ opacity: lp > 0.7 ? 1 : 0 }} />
      </svg>
    </div>
  );
  if (v === "aud") {
    const done = Math.min(AUDIT.length, Math.floor(lp * (AUDIT.length + 0.6)));
    return (
      <div className="vz vz-aud">
        <div className="pin"><span /></div>
        <div className="aud-card">
          <div className="aud-hd"><span>{tx(lang, "Joyida audit")}</span>{" "}<b>{done}/{AUDIT.length}</b></div>
          <div className="aud-pr"><i style={{ transform: `scaleX(${done / AUDIT.length})` }} /></div>
          <ul>
            {AUDIT.map((x0, i) => { const x = tx(lang, x0); return (
              <li key={x} className={i < done ? "on" : undefined}><em>✓</em>{x}</li>
            ); })}
          </ul>
          <i className="aud-scan" aria-hidden="true" />
        </div>
      </div>
    );
  }
  if (v === "score") return (
    <div className="vz vz-score">
      <div className="sc-ring">
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="on" cx="60" cy="60" r="52" pathLength="100" style={{ strokeDashoffset: 100 - 87 * lp }} /></svg>
        <b>{Math.round(87 * lp)}</b>{" "}<small>/ 100</small>
      </div>
      <div className="sc-bars">{BARS.map((h, i) => <i key={i} style={{ "--h": h, transform: `scaleY(${Math.max(0.06, clamp01(lp * 1.7 - i * 0.07))})` } as React.CSSProperties} />)}</div>
    </div>
  );
  return (
    <div className="vz vz-cert" style={{ "--lp": lp } as React.CSSProperties}>
      <div className={`cert-c${lp > 0.6 ? " on" : ""}`}>
        <div className="cert-top"><span>FSA.UZ</span>{" "}<small>{tx(lang, "Sertifikat № 0042")}</small></div>
        <div className="cert-g">MOS-F3</div>
        <div className="cert-n">{tx(lang, "Franshiza standartiga muvofiq")}</div>
        <div className="cert-f"><span>2026</span>{" "}<span className="seal" /></div>
      </div>
    </div>
  );
}

/* Sticky chapters: step rail + big number left, live visual right; title letters fill in with scroll */
export function Chapters({ items, cta, lang }: { items: Chapter[]; cta: string; lang: Lang }) {
  const ref = useRef<HTMLElement>(null);
  const media = useRef<HTMLDivElement>(null);
  const p = useProgress(ref, "sticky");
  const n = items.length;
  const f = Math.min(n - 0.001, p * n);
  const idx = Math.floor(f);
  const local = f - idx;
  const pad = (v: number) => String(v).padStart(2, "0");
  const ease = (x: number) => 1 - Math.pow(1 - clamp01(x), 3);
  /* jump to a chapter from the rail */
  const go = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + scrollY;
    const span = el.offsetHeight - innerHeight;
    scrollTo({ top: top + span * ((i + 0.62) / n), behavior: "smooth" });
  };
  /* gentle 3D tilt of the visual following the pointer */
  const tilt = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = media.current;
    if (!el || e.pointerType !== "mouse") return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mx", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
    el.style.setProperty("--my", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
  };
  const untilt = () => { media.current?.style.setProperty("--mx", "0"); media.current?.style.setProperty("--my", "0"); };
  return (
    <section ref={ref} className="cx ch" style={{ "--n": n } as React.CSSProperties} aria-label={tx(lang, "Baholash bosqichlari")}>
      <div className="ch-st">
        <div className="ch-txt">
          <div className="ch-num"><b>{pad(idx + 1)}</b> / {pad(n)}</div>
          <ol className="ch-rail">
            {items.map((c, i) => (
              <li key={c.t} className={i < idx ? "past" : i === idx ? "now" : undefined}>
                <button type="button" onClick={() => go(i)} aria-current={i === idx ? "step" : undefined}>
                  <i><s style={{ transform: `scaleX(${i < idx ? 1 : i === idx ? local : 0})` }} /></i>
                  <em>{pad(i + 1)}</em>{" "}<span>{c.t}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="ch-big" aria-hidden="true">
            {items.map((c, i) => <span key={c.t} className={i < idx ? "up" : i === idx ? "on" : undefined}>{pad(i + 1)}</span>)}
          </div>
          {items.map((c, i) => {
            const st = i < idx ? "past" : i === idx ? "now" : "next";
            const fill = i < idx ? 1 : i === idx ? Math.min(1, local * 2.2) : 0;
            const letters = [...c.t];
            return (
              <div key={c.t} className={`ch-item ${st}`} aria-hidden={i !== idx}>
                <div className="cx-eb">{tx(lang, "Bosqich")} {pad(i + 1)}</div>
                <h3 className="ch-h" aria-label={c.t}>
                  {letters.map((l, j) => (
                    <span key={j} aria-hidden="true" className={j / letters.length < fill ? "on" : undefined} style={{ "--j": j } as React.CSSProperties}>{l}</span>
                  ))}
                </h3>
                <p>{c.p}</p>
                <div className="ch-tags">{TAGS[c.v].map((x, k) => <span key={x} style={{ "--t": k } as React.CSSProperties}>{tx(lang, x)}</span>)}</div>
                <Link className="cx-cta" href={c.href} tabIndex={i === idx ? 0 : -1}>{cta}<i /></Link>
              </div>
            );
          })}
        </div>
        <div className="ch-media" ref={media} onPointerMove={tilt} onPointerLeave={untilt}>
          {items.map((c, i) => {
            const rev = i <= idx ? 1 : 0;
            const sc = i === idx ? 1.12 - local * 0.12 : i < idx ? 1 : 1.12;
            const lp = i < idx ? 1 : i === idx ? ease(local / 0.72) : 0;
            return (
              <figure key={c.t} className={`ch-fig ${i <= idx ? "on" : ""} ${i === idx ? "cur" : ""}`} style={{ "--r": rev, "--s": sc, zIndex: i } as React.CSSProperties} aria-label={c.alt}>
                {c.img
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={c.img} alt={c.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  : <Vis v={c.v} lp={lp} lang={lang} />}
              </figure>
            );
          })}
          <div className="ch-label" aria-hidden="true"><b>{pad(idx + 1)}</b>{" "}<span>{items[idx]?.t}</span></div>
          <div className="ch-bar"><i style={{ transform: `scaleX(${p})` }} /></div>
        </div>
      </div>
    </section>
  );
}

/* Closing statement */
export function Finale({ kick, a, b, p, href, cta, img, video, poster }: { kick: string; a: string; b: string; p: string; href: string; cta: string; img?: string; video?: string; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const v = useProgress(ref);
  return (
    <section ref={ref} className="cx fn" style={{ "--v": v } as React.CSSProperties} aria-labelledby="fn-h">
      {img
        // eslint-disable-next-line @next/next/no-img-element
        ? <img className="fn-bg" src={img} alt="" aria-hidden="true" loading="lazy" decoding="async" />
        : <div className="fn-glow" aria-hidden="true"><i /><i /></div>}
      {video && <BgVideo src={video} poster={poster || ""} className="fn-vid" />}
      <div className="fn-in">
        <div className="cx-eb">{kick}</div>
        <h2 id="fn-h"><span>{a}</span>{" "}<span>{b}</span></h2>
        <p>{p}</p>
        <Link className="pill pw" href={href}>{cta} ↗</Link>
      </div>
    </section>
  );
}
