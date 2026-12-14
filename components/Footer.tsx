import Link from "next/link";
import { CONTACT } from "@/lib/data";
import { NAV, type Lang, t } from "@/lib/i18n";
import { Logo } from "./Logo";
import { SocialIcon } from "./SocialIcon";

export function Footer({ lang }: { lang: Lang }) {
  return (
    <footer>
      <div className="w">
        <div className="ft">
          <div>
            <Link className="logo" href={`/${lang}`} aria-label="FSA.UZ"><Logo height={28} /></Link>
            <p style={{ marginTop: 18, color: "#a9a9a4" }}>{t(lang, "ftAbout")}</p>
            <div className="soc">
              {CONTACT.social.map(([n, , h]) => (
                <a key={n} href={h} aria-label={n} title={n} target="_blank" rel="noopener noreferrer"><SocialIcon name={n} /></a>
              ))}
            </div>
          </div>
          <div>
            <h4>{t(lang, "pages")}</h4>
            <ul>{NAV.map((n) => <li key={n.href}><Link href={`/${lang}${n.href}`}>{t(lang, n.k)}</Link></li>)}</ul>
          </div>
          <div>
            <h4>{t(lang, "moreP")}</h4>
            <ul>
              <li><Link href={`/${lang}/compare`}>{t(lang, "compare")}</Link></li>
              <li><Link href={`/${lang}/check`}>{t(lang, "check")}</Link></li>
              <li><Link href={`/${lang}/privacy`}>{t(lang, "privacy")}</Link></li>
            </ul>
          </div>
          <div>
            <h4>{t(lang, "contacts")}</h4>
            <ul>
              <li><a href={CONTACT.phoneHref}>{CONTACT.phone}</a></li>
              <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
              <li><a href={CONTACT.telegramHref}>Telegram: {CONTACT.telegram}</a></li>
              <li>{t(lang, "addr")}</li>
            </ul>
          </div>
        </div>
        <div className="fb">
          <span>© {new Date().getFullYear()} FSA — Franshiza Standartlari Assotsiatsiyasi</span>
          <Link href={`/${lang}/privacy`}>{t(lang, "privacy")}</Link>
        </div>
      </div>
    </footer>
  );
}
