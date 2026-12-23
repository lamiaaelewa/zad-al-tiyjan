import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Gallery } from "@/components/motion/Gallery";
import { PageBanner } from "@/components/PageBanner";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { images } from "@/config/images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/projects">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { projectsPage } = await getDictionary(lang);
  return { title: projectsPage.title };
}

export default async function ProjectsPage({ params }: PageProps<"/[lang]/projects">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.projectsPage;

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-20">
        <PageBanner title={t.title} intro={t.intro} image={images.projects.banner} />

        <div className="wrap mt-10 sm:mt-16">
          <h2 className="heading">{t.galleryTitle}</h2>
          <Gallery
            sources={images.projects.gallery}
            alt={t.imageAlt}
            className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-8 sm:gap-3 md:grid-cols-3 max-sm:[&>:last-child:nth-child(odd)]:col-span-2"
            frame="aspect-[3/2] rounded-2xl bg-sand sm:rounded-3xl"
            labels={dict.common}
          />
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
