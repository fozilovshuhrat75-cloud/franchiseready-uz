"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { type Lang, t } from "@/lib/i18n";
import { LeadForm } from "./LeadForm";
import { tx } from "@/lib/tx";
import type { SheetName } from "@/lib/sheets";

type Open = { title?: string; source: string; gate?: string; sheet?: SheetName };
const C = createContext<(o: Open) => void>(() => {});
export const useApply = () => useContext(C);

export function ApplyProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [o, setO] = useState<Open | null>(null);
  const [toast, setToast] = useState("");
  useEffect(() => {
    if (o) ref.current?.showModal?.();
  }, [o]);
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(""), 3500);
    return () => clearTimeout(id);
  }, [toast]);
  const close = () => { ref.current?.close(); setO(null); };
  return (
    <C.Provider value={setO}>
      {children}
      <dialog ref={ref} onClose={() => setO(null)} onClick={(e) => { if (e.target === ref.current) close(); }} aria-labelledby="dlg-t">
        {o && (
          <div className="dlg">
            <button className="x" type="button" onClick={close} aria-label={tx(lang, "Yopish")}>×</button>
            <div className="kick">{o.gate ? "PDF" : t(lang, "apply")}</div>
            <h2 id="dlg-t" style={{ fontSize: 26, paddingRight: 40 }}>{o.title || t(lang, "formT")}</h2>
            {o.gate && <p className="mut">{tx(lang, "Yuklab olish uchun ism va telefonni kiriting.")}</p>}
            <LeadForm
              lang={lang}
              source={o.source}
              sheet={o.sheet}
              variant={o.gate ? "gate" : "lead"}
              submitLabel={o.gate ? t(lang, "dlPdf") : undefined}
              onDone={o.gate ? () => { const g = o.gate!; close(); if (g.startsWith("/")) window.location.href = g; else setToast(tx(lang, "PDF fayl tez orada joylanadi")); } : undefined}
            />
          </div>
        )}
      </dialog>
      <div className={`toast${toast ? " on" : ""}`} role="status" aria-live="polite">{toast}</div>
    </C.Provider>
  );
}

export function ApplyButton({ children, className = "btn b1", title, source, gate, sheet, style }: { children: ReactNode; className?: string; title?: string; source: string; gate?: string; sheet: SheetName; style?: React.CSSProperties }) {
  const open = useApply();
  return (
    <button type="button" className={className} style={style} onClick={() => open({ title, source, gate, sheet })}>
      {children}
    </button>
  );
}
