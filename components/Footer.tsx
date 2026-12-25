import Link from "next/link";
import { dl } from "@/lib/data";
import { NAV, type Lang, t } from "@/lib/i18n";
import { NEWS_LIVE, TELEGRAM_LIVE } from "@/lib/data";
import { LogoFull } from "./Logo";
import { SocialIcon } from "./SocialIcon";
import { tx } from "@/lib/tx";
import { FootLogo, ToTop } from "./ToTop";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer>
      <div className="w">
        <div className="ft">
          <div>
            <FootLogo label={tx(lang, "Tepaga")}><LogoFull height={46} /></FootLogo>
            <p style={{ marginTop: 18, color: "#a9a9a4" }}>{t(lang, "ftAbout")}</p>
            <div className="soc">
              {dl(lang).CONTACT.social.map(([n, , h]) => (
                <a key={n} href={h} aria-label={n} title={n} target="_blank" rel="noopener noreferrer"><SocialIcon name={n} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4>{t(lang, "pages")}</h4>
            <ul>{NAV.filter((n) => NEWS_LIVE || n.href !== "/news").map((n) => <li key={n.href}><Link href={`/${lang}${n.href}`}>{t(lang, n.k)}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{t(lang, "moreP")}</h4>
            <ul>
              <li><Link href={`/${lang}/verify`}>{t(lang, "verify")}</Link></li>
              <li><Link href={`/${lang}/check`}>{t(lang, "check")}</Link></li>
              <li><Link href={`/${lang}/ethics`}>{t(lang, "ethics")}</Link></li>
              <li><Link href={`/${lang}/independence`}>{t(lang, "walls")}</Link></li>
              <li><Link href={`/${lang}/privacy`}>{t(lang, "privacy")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t(lang, "contacts")}</h4>
            <ul>
              <li><a href={dl(lang).CONTACT.phoneHref}>{dl(lang).CONTACT.phone}</a></li>
              <li><a href={`mailto:${dl(lang).CONTACT.email}`}>{dl(lang).CONTACT.email}</a></li>
              {TELEGRAM_LIVE && <li><a href={dl(lang).CONTACT.telegramHref}>Telegram: {dl(lang).CONTACT.telegram}</a></li>}
              <li><a href={dl(lang).CONTACT.mapHref} target="_blank" rel="noopener noreferrer">{t(lang, "addr")}</a></li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} {tx(lang, "FSA — Franshiza Standartlari Assotsiatsiyasi")}</span>
          <ToTop label={tx(lang, "Tepaga")} />
          <Link href={`/${lang}/privacy`}>{t(lang, "privacy")}</Link>
        </div>
      </div>
    </footer>
  );
}
