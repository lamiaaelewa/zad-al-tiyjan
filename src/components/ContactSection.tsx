"use client";

import type { FormEvent } from "react";
import { FaPhoneVolume, FaRegEnvelopeOpen, FaLocationDot } from "react-icons/fa6";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/config/site";
import type { Dictionary } from "@/i18n/dictionaries/en";

const field =
  "mt-2 w-full rounded-2xl border border-transparent bg-paper px-4 py-3 text-[16px] sm:text-[14px] font-medium text-ink placeholder:font-normal placeholder:text-mist/70 focus:border-teal focus:bg-white focus:outline-none";

type Props = {
  t: Dictionary["contactSection"];
  /** Short version used on the Services page: no heading or intro lines. */
  compact?: boolean;
  /** Contact page: the title is the page heading. */
  page?: boolean;
};

export function ContactSection({ t, compact = false, page = false }: Props) {
  const Title = page ? "h1" : "h2";
  /** No mail server yet: opens the visitor's email app with the message filled in. */
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? "").trim();
    const subject = `${t.mailSubject} ${get("firstName")} ${get("lastName")}`;
    const body = `${get("message")}\n\n${t.form.email}: ${get("email")}\n${t.form.phone}: ${get("phone")}`;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  const input = (name: "firstName" | "lastName" | "email" | "phone", type: string) => (
    <label className="block">
      {t.form[name]}
      <input name={name} type={type} placeholder={t.form[name]} required className={field} />
    </label>
  );

  const map = (
    <iframe
      src={`${site.officeMapEmbedUrl}&hl=${t.mapLanguage}`}
      title={t.address}
      className="h-[300px] w-full max-w-[510px] rounded-3xl border-0"
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
    />
  );

  const heading = "font-display text-[18px] font-bold";
  const item = "flex gap-4 rounded-3xl border border-line bg-white p-4 sm:p-5";
  const badge = "flex size-11 shrink-0 items-center justify-center rounded-2xl bg-lime";

  return (
    <section className={page ? "pt-6 sm:pt-10" : "pt-14 sm:pt-20"}>
      {!compact && (
        <>
          <Title className={`${page ? "enter " : ""}heading text-center`}>{t.title}</Title>
          <Reveal as="p" delay={0.1} className="mx-auto mt-4 max-w-[660px] text-center text-[16px] leading-7 sm:leading-8 text-mist">
            {t.subtitle}
          </Reveal>
        </>
      )}

      <div className="mt-8 grid items-start gap-3 sm:mt-10 sm:gap-5 md:grid-cols-2">
        <Reveal from="start" className="space-y-3 text-[14px] leading-7">
          <div className={item}>
            <span className={badge}>
              <FaPhoneVolume aria-hidden />
            </span>
            <div>
              <h3 className={heading}>{t.callTitle}</h3>
              {!compact && <p className="text-mist">{t.callText}</p>}
              <p className="font-semibold">
                {!compact && `${t.callNow} `}
                <a href={compact ? site.phoneHref : `tel:${site.contactPhone}`} dir="ltr" className="hover:text-teal">
                  {compact ? site.phoneDisplay : site.contactPhone}
                </a>
              </p>
            </div>
          </div>
          <div className={item}>
            <span className={badge}>
              <FaRegEnvelopeOpen aria-hidden />
            </span>
            <div>
              <h3 className={heading}>{t.mailTitle}</h3>
              {!compact && <p className="text-mist">{t.mailText}</p>}
              <a href={`mailto:${site.email}`} className="font-semibold hover:text-teal">
                {site.email}
              </a>
            </div>
          </div>
          <div className={item}>
            <span className={badge}>
              <FaLocationDot aria-hidden />
            </span>
            <div>
              <h3 className={heading}>{t.visitTitle}</h3>
              {!compact && <p className="text-mist">{t.visitText}</p>}
              <p className="font-semibold">{t.address}</p>
            </div>
          </div>
          {map}
        </Reveal>

        <Reveal as="form" from="end" delay={0.1} onSubmit={onSubmit} className="space-y-4 rounded-[32px] border border-line bg-white p-5 text-[14px] font-semibold sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {input("firstName", "text")}
            {input("lastName", "text")}
          </div>
          {input("email", "email")}
          {input("phone", "tel")}
          <label className="block">
            {t.form.message}
            <textarea name="message" rows={4} placeholder={t.form.message} required className={field} />
          </label>
          <button type="submit" className="btn btn-ink w-full">
            {t.form.submit}
          </button>
        </Reveal>
      </div>
    </section>
  );
}
