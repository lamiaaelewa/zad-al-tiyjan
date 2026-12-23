import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { PageBanner } from "@/components/PageBanner";
import { OurServices } from "@/components/home/OurServices";
import { Solutions } from "@/components/home/Solutions";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav, localHref } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { servicesPage } = await getDictionary(lang);
  return { title: servicesPage.breadcrumbCurrent };
}

export default async function ServicesPage({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);
  const t = dict.servicesPage;

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-20">
        <PageBanner
          title={t.title}
          homeLabel={t.breadcrumbHome}
          homeHref={localHref(lang, "home")}
          current={t.breadcrumbCurrent}
        />
        <OurServices t={dict.services} lang={lang} />
        <Solutions t={dict.solutions} lang={lang} />
        <div className="wrap">
          <ContactSection t={dict.contactSection} compact />
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
