"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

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
    setOn(true);
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) v.play().catch(() => {}); else v.pause();
    }, { threshold: 0.05 });
    io.observe(v);
    return () => io.disconnect();
  }, [src]);
  if (!src) return null;
  return (
    <video ref={ref} className={`bgv ${on ? "on" : ""} ${className || ""}`} poster={poster} muted loop playsInline preload="metadata" aria-hidden="true" tabIndex={-1}>
      {on && <source src={src} type="video/mp4" />}
    </video>
  );
}

/* Manifest: words light up one by one while scrolling */
export function Manifest({ text, accent, by, video, poster }: { text: string; accent: number; by: string; video?: string; poster?: string }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref);
  const words = text.split(" ");
  const lit = p * (words.length + 2);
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
    <section ref={ref} className="cx mf" aria-label="Manifest">
      {video && <BgVideo src={video} poster={poster || ""} className="mf-vid" />}
      <div className="mf-in">
        <div className="cx-eb">Manifest</div>
        <p className="mf-t">
          {words.map((w, i) => {
            const k = Math.max(0, Math.min(1, lit - i));
            return (
              <span key={i} className={i >= words.length - accent ? "ac" : undefined} style={{ "--k": k } as React.CSSProperties}>
                {w}{" "}
              </span>
            );
          })}
        </p>
        <div className="mf-by"><i />{by}</div>
      </div>
    </section>
  );
}

export type Chapter = { t: string; p: string; v: "doc" | "fin" | "aud" | "score" | "cert"; alt: string; href: string; img?: string };

/* Brand-built visuals for each chapter (replaced by a photo when img is given) */
function Vis({ v }: { v: Chapter["v"] }) {
  if (v === "doc") return (
    <div className="vz vz-doc">
      {[0, 1, 2].map((i) => (<div key={i} className={`sheet s${i}`}><b /><i /><i /><i /><i className="sh" /><i /><i className="sh" /></div>))}
      <div className="stamp"><span>FSA</span><small>tekshirildi</small></div>
    </div>
  );
  if (v === "fin") return (
    <div className="vz vz-fin">
      <div className="fin-k"><small>Qoplanish</small><b>18 oy</b></div>
      <div className="fin-k r"><small>Marja</small><b>24%</b></div>
      <svg viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
        <defs><linearGradient id="fg" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF5200" stopOpacity=".45" /><stop offset="1" stopColor="#FF5200" stopOpacity="0" /></linearGradient></defs>
        {[40, 90, 140, 190].map((y) => <line key={y} x1="0" x2="400" y1={y} y2={y} />)}
        <path className="ar" d="M0 200 C60 190 90 170 130 150 S210 140 250 100 S330 60 400 30 L400 220 L0 220Z" fill="url(#fg)" />
        <path className="ln" d="M0 200 C60 190 90 170 130 150 S210 140 250 100 S330 60 400 30" />
        <circle cx="250" cy="100" r="6" />
      </svg>
    </div>
  );
  if (v === "aud") return (
    <div className="vz vz-aud">
      <div className="pin"><span /></div>
      <ul>
        {["Standartlar kitobi", "Xodimlar o'qitilgani", "Mahsulot sifati", "Kassa va hisobot", "Mijoz tajribasi"].map((x, i) => (
          <li key={x} style={{ "--i": i } as React.CSSProperties}><em>✓</em>{x}</li>
        ))}
      </ul>
    </div>
  );
  if (v === "score") return (
    <div className="vz vz-score">
      <div className="sc-ring"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="52" /><circle className="on" cx="60" cy="60" r="52" pathLength="100" /></svg><b>87</b><small>/ 100</small></div>
      <div className="sc-bars">{[9, 8, 10, 7, 9, 8, 9, 10, 8, 9].map((h, i) => <i key={i} style={{ "--h": h } as React.CSSProperties} />)}</div>
    </div>
  );
  return (
    <div className="vz vz-cert">
      <div className="cert-c">
        <div className="cert-top"><span>FSA.UZ</span><small>Sertifikat № 0042</small></div>
        <div className="cert-g">A</div>
        <div className="cert-n">Franshiza standartiga muvofiq</div>
        <div className="cert-f"><span>2026</span><span className="seal" /></div>
      </div>
    </div>
  );
}

/* Sticky chapters: text left, image right; letters of the title fill in with scroll */
export function Chapters({ items, cta }: { items: Chapter[]; cta: string }) {
  const ref = useRef<HTMLElement>(null);
  const p = useProgress(ref, "sticky");
  const n = items.length;
  const f = Math.min(n - 0.001, p * n);
  const idx = Math.floor(f);
  const local = f - idx;
  const pad = (v: number) => String(v).padStart(2, "0");
  return (
    <section ref={ref} className="cx ch" style={{ "--n": n } as React.CSSProperties} aria-label="Baholash bosqichlari">
      <div className="ch-st">
        <div className="ch-txt">
          <div className="ch-num"><b>{pad(idx + 1)}</b> / {pad(n)}</div>
          {items.map((c, i) => {
            const st = i < idx ? "past" : i === idx ? "now" : "next";
            const fill = i < idx ? 1 : i === idx ? Math.min(1, local * 2.2) : 0;
            const letters = [...c.t];
            return (
              <div key={c.t} className={`ch-item ${st}`} aria-hidden={i !== idx}>
                <div className="cx-eb">Bosqich {pad(i + 1)}</div>
                <h3 className="ch-h">
                  {letters.map((l, j) => (
                    <span key={j} className={j / letters.length < fill ? "on" : undefined}>{l}</span>
                  ))}
                </h3>
                <p>{c.p}</p>
                <Link className="cx-cta" href={c.href} tabIndex={i === idx ? 0 : -1}>{cta}<i /></Link>
              </div>
            );
          })}
        </div>
        <div className="ch-media">
          {items.map((c, i) => {
            const rev = i < idx ? 1 : i === idx ? 1 : 0;
            const sc = i === idx ? 1.12 - local * 0.12 : i < idx ? 1 : 1.12;
            return (
              <figure key={c.t} className={`ch-fig ${i <= idx ? "on" : ""} ${i === idx ? "cur" : ""}`} style={{ "--r": rev, "--s": sc, zIndex: i } as React.CSSProperties} aria-label={c.alt}>
                {c.img
                  // eslint-disable-next-line @next/next/no-img-element
                  ? <img src={c.img} alt={c.alt} loading={i === 0 ? "eager" : "lazy"} decoding="async" />
                  : <Vis v={c.v} />}
              </figure>
            );
          })}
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
        <h2 id="fn-h"><span>{a}</span><span>{b}</span></h2>
        <p>{p}</p>
        <Link className="pill pw" href={href}>{cta} ↗</Link>
      </div>
    </section>
  );
}
