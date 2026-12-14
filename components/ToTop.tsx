"use client";
import type { ReactNode } from "react";

/* eased scroll to top: quick start, long soft landing (easeInOutQuart), duration scales with distance */
let raf = 0;
const up = () => {
  const y0 = window.scrollY;
  if (y0 <= 0) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { window.scrollTo(0, 0); return; }
  cancelAnimationFrame(raf);
  const dur = Math.min(1600, 650 + y0 * 0.08);
  const ease = (k: number) => (k < 0.5 ? 8 * k ** 4 : 1 - (-2 * k + 2) ** 4 / 2);
  const root = document.documentElement;
  const prev = root.style.scrollBehavior;
  root.style.scrollBehavior = "auto";
  const t0 = performance.now();
  const stop = () => { cancelAnimationFrame(raf); cleanup(); };
  const cleanup = () => { root.style.scrollBehavior = prev; removeEventListener("wheel", stop); removeEventListener("touchstart", stop); };
  addEventListener("wheel", stop, { passive: true });
  addEventListener("touchstart", stop, { passive: true });
  const step = (t: number) => {
    const k = Math.min(1, (t - t0) / dur);
    window.scrollTo(0, Math.round(y0 * (1 - ease(k))));
    if (k < 1) raf = requestAnimationFrame(step); else cleanup();
  };
  raf = requestAnimationFrame(step);
};

/* footer logo: scrolls the page back to the top */
export function FootLogo({ children, label }: { children: ReactNode; label: string }) {
  return (
    <button type="button" className="logo ft-logo" aria-label={label} title={label} onClick={up}>
      {children}
    </button>
  );
}

export function ToTop({ label }: { label: string }) {
  return (
    <button type="button" className="totop" onClick={up} aria-label={label}>
      <span>{label}</span>
      <i aria-hidden="true">↑</i>
    </button>
  );
}
