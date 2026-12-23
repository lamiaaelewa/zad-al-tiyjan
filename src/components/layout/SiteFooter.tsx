import Image from "next/image";
import Link from "next/link";
import {
  FaXTwitter,
  FaInstagram,
  FaSnapchat,
  FaFacebook,
  FaRegFile,
  FaEnvelope,
  FaLocationDot,
  FaArrowRight,
} from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { contractingHref, eventHref, exhibitionHref, localHref, type RouteKey } from "@/lib/routes";

const socials = [
  { href: site.social.twitter, label: "X (Twitter)", Icon: FaXTwitter },
  { href: site.social.instagram, label: "Instagram", Icon: FaInstagram },
  { href: site.social.snapchat, label: "Snapchat", Icon: FaSnapchat },
  { href: site.social.facebook, label: "Facebook", Icon: FaFacebook },
];

/** Footer "Our Services" links, in dictionary order. */
const serviceLinks: RouteKey[] = ["services", "services", "services", "homeFoundation"];
const infoLinks: RouteKey[] = ["home", "about", "services", "projects", "homeFoundation", "contact"];

const columnTitle = "text-xs font-bold uppercase tracking-[0.14em] text-lime";
const link = "group flex items-center gap-2 text-white/80 transition-colors hover:text-white";
const arrow = "size-3 -translate-x-1 text-lime opacity-0 transition group-hover:translate-x-0 group-hover:opacity-100 rtl:rotate-180";

export function SiteFooter({ t, lang, logoAlt }: { t: Dictionary["footer"]; lang: string; logoAlt: string }) {
  return (
    <footer className="on-dark mt-3 rounded-t-[40px] bg-ink text-white">
      <div className="wrap grid grid-cols-2 gap-x-6 gap-y-10 py-12 sm:gap-12 sm:py-16 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-10">
        <Reveal className="max-sm:col-span-2">
          <Image {...images.brand.logo} alt={logoAlt} className="logo-light h-auto w-32" />
          <p className="mt-5 max-w-sm text-[15px] max-sm:max-w-none leading-7 text-white/70">{t.about}</p>
          <ul className="mt-7 flex gap-2.5">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  className="flex size-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-lime hover:bg-lime hover:text-ink"
                >
                  <Icon className="size-4" />
                </a>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h2 className={columnTitle}>{t.servicesTitle}</h2>
          <ul className="mt-6 space-y-3 text-[15px]">
            {t.services.map((label, i) => (
              <li key={label}>
                <Link href={[contractingHref(lang), eventHref(lang), exhibitionHref(lang)][i] ?? localHref(lang, serviceLinks[i])} className={link}>
                  {label}
                  <FaArrowRight className={arrow} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.2}>
          <h2 className={columnTitle}>{t.infoTitle}</h2>
          <ul className="mt-6 space-y-3 text-[15px]">
            {infoLinks.map((key) => (
              <li key={key}>
                <Link href={localHref(lang, key)} className={link}>
                  {t.info[key]}
                  <FaArrowRight className={arrow} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.3} className="max-sm:col-span-2">
          <a href={site.companyProfileUrl} className="btn btn-lime w-full">
            <FaRegFile aria-hidden />
            {t.companyProfile}
          </a>
          <iframe
            src={`${site.mapEmbedUrl}&hl=${t.mapLanguage}`}
            title={t.mapTitle}
            className="mt-4 h-[140px] w-full rounded-2xl border-0"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <a href={`mailto:${site.email}`} className="mt-4 flex items-center gap-3 text-[15px] transition-colors hover:text-lime">
            <FaEnvelope className="text-lime" aria-hidden />
            {site.email}
          </a>
          <p className="mt-3 flex items-center gap-3 text-[15px] text-white/80">
            <FaLocationDot className="text-lime" aria-hidden />
            {t.location}
          </p>
        </Reveal>
      </div>

      <div className="border-t border-white/10">
        <p className="wrap py-5 text-[13px] text-white/60">{t.copyright.replace("{year}", String(site.copyrightYear))}</p>
      </div>
    </footer>
  );
}
