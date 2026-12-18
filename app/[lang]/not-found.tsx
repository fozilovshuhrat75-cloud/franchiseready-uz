"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tri } from "@/components/Logo";
import { isLang, type Lang } from "@/lib/i18n";
import { tx } from "@/lib/tx";

export default function NotFound() {
  const seg = usePathname()?.split("/")[1] ?? "";
  const lang: Lang = isLang(seg) ? seg : "uz";
  return (
    <section className="band"><div className="w">
      <div className="big404" aria-hidden="true">4<Tri size={160} />4</div>
      <h1>{tx(lang, "Sahifa topilmadi")}</h1>
      <p className="lead">{tx(lang, "Havola eskirgan yoki sahifa koʻchirilgan boʻlishi mumkin.")}</p>
      <div className="btns"><Link className="btn b3" href={`/${lang}`}>{tx(lang, "Bosh sahifaga")}</Link><Link className="btn b2" href={`/${lang}/rating`}>{tx(lang, "Franshiza reytingi")}</Link></div>
    </div></section>
  );
}
