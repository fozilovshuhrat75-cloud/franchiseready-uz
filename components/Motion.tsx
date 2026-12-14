"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/* Elements that fade/slide in when they enter the viewport */
const REVEAL = [
  ".sh", ".card", ".stat", ".kpi", ".steps>div", ".aud>div", ".lead-b>*", ".post", ".acc details",
  ".bar", ".tl>div", ".svc", ".lv>div", ".chart", ".formwrap>*", ".ct>*", ".kv>div", ".docs a",
  ".slider>*", ".pc", ".cite", ".arch a", ".bhead>*", ".tbl", ".ph-h .crumb", ".ph-h h1", ".ph-h .lead",
  ".fcta h2", ".fcta .btns", ".mkt>div:first-child>*", ".cl-list>div", ".map", ".quiz", ".prose>*", ".art-b>*",
  ".ft>div", ".team .card", ".empty", ".rbar",
].join(",");
const COUNT = ".stat b, .kpi b, .kv b, .lv b, .tier .pr, .res-score, .cert .sc b";
const TILT = ".fc, a.card, .tier, .aud>div, .chart, .lb";

function stagger(el: Element) {
  const p = el.parentElement;
  if (!p) return 0;
  let i = 0;
  for (const c of Array.from(p.children)) {
    if (c === el) break;
    if (c.matches(REVEAL)) i++;
  }
  return Math.min(i, 7);
}

function countUp(el: HTMLElement) {
  if (el.dataset.cu) return;
  el.dataset.cu = "1";
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  let node: Text | null = null;
  while (walker.nextNode()) {
    const n = walker.currentNode as Text;
    if (/\d/.test(n.data)) { node = n; break; }
  }
  if (!node) return;
  const orig = node.data;
  const m = orig.match(/\d[\d\s ,.]*\d|\d/);
  if (!m || m.index === undefined) return;
  const raw = m[0];
  const sep = /\d[\s ]\d{3}/.test(raw) ? " " : /\d,\d{3}/.test(raw) ? "," : "";
  const clean = raw.replace(/[\s ]/g, "").replace(sep === "," ? /,/g : /$^/, "").replace(",", ".");
  const target = parseFloat(clean);
  if (!isFinite(target) || target === 0) return;
  const dec = (clean.split(".")[1] || "").length;
  const pre = orig.slice(0, m.index), post = orig.slice(m.index + raw.length);
  const fmt = (v: number) => {
    let s = v.toFixed(dec);
    if (sep) { const [a, b] = s.split("."); s = a.replace(/\B(?=(\d{3})+(?!\d))/g, sep === " " ? " " : ",") + (b ? "." + b : ""); }
    return pre + s + post;
  };
  const dur = 1400, t0 = performance.now(), tn = node;
  tn.data = fmt(0);
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    const e = 1 - Math.pow(1 - k, 4);
    tn.data = k < 1 ? fmt(target * e) : orig;
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

export function Motion() {
  const path = usePathname();

  useEffect(() => {
    (window as unknown as { __fsaMotion: number }).__fsaMotion = 1;
    const root = document.documentElement;
    root.classList.add("mo");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          if (!e.isIntersecting) continue;
          const el = e.target as HTMLElement;
          el.classList.add("in");
          io.unobserve(el);
          setTimeout(() => el.classList.add("done"), 950 + Number(el.style.getPropertyValue("--d") || 0) * 80);
          if (!reduce) {
            if (el.matches(COUNT)) countUp(el);
            el.querySelectorAll<HTMLElement>(COUNT).forEach(countUp);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
    );

    const scan = () => {
      document.querySelectorAll<HTMLElement>(`${REVEAL}, .ring, .bar, .cols, .donut, .meter, ${COUNT}`).forEach((el) => {
        if (el.dataset.mo) return;
        el.dataset.mo = "1";
        if (el.matches(REVEAL)) el.style.setProperty("--d", String(stagger(el)));
        io.observe(el);
      });
    };
    scan();
    let raf = 0;
    const mo = new MutationObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(scan); });
    mo.observe(document.body, { childList: true, subtree: true });

    /* scroll progress + header state */
    const bar = document.getElementById("sprog");
    const onScroll = () => {
      const h = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.transform = `scaleX(${h > 0 ? scrollY / h : 0})`;
      root.classList.toggle("scrolled", scrollY > 12);
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });

    /* pointer tilt + spotlight */
    let cur: HTMLElement | null = null;
    const fine = matchMedia("(pointer:fine)").matches && !reduce;
    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element).closest?.(TILT) as HTMLElement | null;
      if (cur && cur !== el) { cur.style.removeProperty("--rx"); cur.style.removeProperty("--ry"); cur.classList.remove("hov"); }
      cur = el;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
      el.classList.add("hov");
      el.style.setProperty("--mx", `${x * 100}%`);
      el.style.setProperty("--my", `${y * 100}%`);
      el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
      el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    };
    if (fine) addEventListener("pointermove", onMove, { passive: true });

    /* failsafe: anything still hidden after 2.5s is shown */
    const fs = setTimeout(() => document.querySelectorAll(`${REVEAL}`).forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < innerHeight && r.bottom > 0) el.classList.add("in");
    }), 2500);

    return () => {
      io.disconnect(); mo.disconnect(); clearTimeout(fs);
      removeEventListener("scroll", onScroll);
      if (fine) removeEventListener("pointermove", onMove);
    };
  }, [path]);

  return <div id="sprog" aria-hidden="true" />;
}
