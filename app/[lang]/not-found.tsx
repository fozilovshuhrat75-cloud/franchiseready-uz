import Link from "next/link";
import { Tri } from "@/components/Logo";

export default function NotFound() {
  return (
    <section className="band"><div className="w">
      <div className="big404" aria-hidden="true">4<Tri size={160} />4</div>
      <h1>Sahifa topilmadi</h1>
      <p className="lead">Havola eskirgan yoki sahifa ko&apos;chirilgan bo&apos;lishi mumkin.</p>
      <div className="btns"><Link className="btn b3" href="/uz">Bosh sahifaga</Link><Link className="btn b2" href="/uz/rating">Franshiza reytingi</Link></div>
    </div></section>
  );
}
