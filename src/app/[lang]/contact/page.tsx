import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildNav } from "@/lib/routes";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const { contactSection } = await getDictionary(lang);
  return { title: contactSection.title };
}

export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return (
    <>
      <SiteHeader
        lang={lang}
        nav={buildNav(lang, dict)}
        labels={{ ...dict.nav, logoAlt: dict.common.logoAlt, language: dict.common.language }}
      />

      <main className="pb-12 sm:pb-24">
        <div className="wrap !max-w-[1080px]">
          <ContactSection t={dict.contactSection} page />
        </div>
      </main>

      <SiteFooter t={dict.footer} lang={lang} logoAlt={dict.common.logoAlt} />
      <WhatsAppButton label={dict.whatsapp.label} />
    </>
  );
}
