import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPage } from "@/components/SolutionPage";
import { images } from "@/config/images";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

type Props = PageProps<"/[lang]/solutions/led-screen-rentals">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = (await getDictionary(lang)).ledScreens;
  return { title: t.title, description: t.intro.slice(0, 155) };
}

export default async function LedScreensPage({ params }: Props) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const dict = await getDictionary(lang);

  return <SolutionPage lang={lang} dict={dict} t={dict.ledScreens} {...images.ledScreens} />;
}
