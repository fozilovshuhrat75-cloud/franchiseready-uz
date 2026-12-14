"use client";
import { useEffect, useRef, useState } from "react";

/* Becomes true once the element has entered the viewport (or was scrolled past).
   IntersectionObserver with threshold 0 + a scroll/resize fallback, so content never stays hidden
   on very tall elements, very large (zoomed-out) viewports or fast jumps. */
export function useSeen<T extends Element>(_th?: number) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    let done = false;
    const show = () => { if (done) return; done = true; setSeen(true); cleanup(); };
    const check = () => { const r = el.getBoundingClientRect(); if (r.top < innerHeight * 0.92 && r.bottom > -innerHeight * 50) show(); };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) show(); }, { threshold: 0, rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    let raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(check); };
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    const t = setTimeout(check, 400);
    function cleanup() { io.disconnect(); removeEventListener("scroll", onScroll); removeEventListener("resize", onScroll); cancelAnimationFrame(raf); clearTimeout(t); }
    return cleanup;
  }, [seen]);
  return [ref, seen] as const;
}
