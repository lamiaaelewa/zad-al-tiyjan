import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FaLayerGroup, FaRegFile } from "react-icons/fa6";
import { HomeFoundationGallery } from "@/components/HomeFoundationGallery";
import { Reveal } from "@/components/motion/Reveal";
import { RichText } from "@/components/RichText";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { site } from "@/config/site";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/home-foundation">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { homeFoundationPage } = await getDictionary(lang);
  return { title: homeFoundationPage.title, description: homeFoundationPage.intro.slice(0, 155) };
}

function Divider() {
  return (
    <div className="flex items-center gap-4 text-teal" aria-hidden="true">
      <span className="h-px flex-1 bg-line" />
      <FaLayerGroup className="size-5" />
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export default async function HomeFoundationPage({ params }: PageProps<"/[lang]/home-foundation">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.homeFoundationPage;

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pt-5 pb-14 sm:pt-10 sm:pb-20">
        <div className="wrap">
          <h1 className="sr-only">{t.title}</h1>
          <p className="enter mx-auto max-w-4xl text-center font-display text-[17px] font-medium leading-[1.75] sm:text-[26px] sm:leading-[1.6]">{t.intro}</p>
          <div className="enter mt-6 text-center sm:mt-8 [animation-delay:0.15s]">
            <a href={site.homeFoundationProfileUrl} className="btn btn-lime">
              <FaRegFile aria-hidden />
              {t.profileButton}
            </a>
          </div>

          <div className="my-7 sm:my-10">
            <Divider />
          </div>

          <HomeFoundationGallery tabs={t.tabs} labels={dict.common}>
            <div>
              <Reveal as="h2" className="heading max-sm:px-2">
                {t.whatWeDoTitle}
              </Reveal>
              <p className="mt-3 max-w-[820px] text-[16px] leading-7 max-sm:px-2 sm:mt-4 sm:leading-8 text-mist">
                <RichText text={t.whatWeDoText} />
              </p>

              <div className="mt-6 grid gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
                {t.services.map((s, i) => (
                  <Reveal as="article" delay={(i % 3) * 0.1} key={s.title} className="lift rounded-3xl bg-paper p-5 sm:p-7">
                    <span aria-hidden className="block h-1.5 w-10 rounded-full bg-teal" />
                    <h3 className="mt-4 font-display text-[19px] sm:mt-5 font-bold leading-snug">{s.title}</h3>
                    <p className="mt-2 text-[15px] leading-7 sm:mt-3 sm:text-[14px] text-mist">{s.text}</p>
                  </Reveal>
                ))}
              </div>

              <Reveal className="on-dark mt-3 rounded-[28px] bg-ink p-5 sm:mt-10 text-white sm:p-10">
                <h2 className="font-display text-[24px] font-bold text-lime sm:text-[30px]">{t.whyTitle}</h2>
                <ul className="mt-6 grid gap-4 sm:grid-cols-2">
                  {t.why.map((item) => (
                    <li key={item} className="border-t border-white/15 pt-4 text-[15px] leading-7">
                      <RichText text={item} />
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </HomeFoundationGallery>

          <div className="mt-10 sm:mt-20">
            <Divider />
          </div>
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
