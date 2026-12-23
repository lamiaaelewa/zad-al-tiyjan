"use client";

import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { FaPhone, FaRegEnvelope, FaRegAddressCard, FaBars, FaXmark } from "react-icons/fa6";
import { images } from "@/config/images";
import { site } from "@/config/site";
import type { NavLink } from "@/lib/routes";
import { LanguageSwitcher } from "./LanguageSwitcher";

type Props = {
  lang: string;
  nav: NavLink[];
  labels: { companyProfile: string; openMenu: string; closeMenu: string; mainMenu: string; logoAlt: string; language: string };
};

/** Slim contact strip + floating navigation bar, sticky together at the top of the page. */
export function SiteHeader({ lang, nav, labels }: Props) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setScrolled(y > 24));
  const isActive = (href: string) => pathname === href || pathname === `${href}/`;

  return (
    <header className="sticky top-0 z-40" style={{ viewTransitionName: "site-header" }}>
      {/* Contact strip */}
      <div className="on-dark relative z-20 bg-ink text-white/85">
        <div className="wrap flex h-9 items-center justify-between gap-3 text-[13px] font-medium">
          <a href={site.phoneHref} className="flex items-center gap-2 transition-colors hover:text-lime" dir="ltr">
            <FaPhone className="size-3 -scale-x-100 text-lime" aria-hidden />
            <span>{site.phoneDisplay}</span>
          </a>
          <a href={`mailto:${site.email}`} className="hidden items-center gap-2 transition-colors hover:text-lime sm:flex">
            <FaRegEnvelope className="size-3.5 text-lime" aria-hidden />
            <span>{site.email}</span>
          </a>
          <LanguageSwitcher lang={lang} label={labels.language} closeLabel={labels.closeMenu} />
        </div>
      </div>

      {/* Floating navigation bar */}
      <div className="wrap relative py-3">
        <div
          className={`flex h-16 items-center justify-between gap-3 rounded-full border border-line bg-white/90 ps-5 pe-2 backdrop-blur-md transition-shadow duration-300 lg:h-[72px] lg:pe-3 ${
            scrolled ? "shadow-[0_16px_32px_-16px_rgba(11,34,38,0.35)]" : ""
          }`}
        >
          <Link href={nav[0].href} className="shrink-0">
            <Image
              {...images.brand.logo}
              alt={labels.logoAlt}
              className={`logo-ink h-11 w-auto transition-transform duration-300 motion-reduce:transition-none lg:h-12 ${scrolled ? "scale-90" : ""}`}
              preload
            />
          </Link>

          <nav className="hidden lg:block" aria-label={labels.mainMenu}>
            <ul className="flex items-center gap-1 text-[14px] font-semibold">
              {nav.map((item) => (
                <li key={item.key}>
                  <Link
                    href={item.href}
                    className={`group relative block rounded-full px-3 py-2 transition-colors duration-300 ${
                      isActive(item.href) ? "bg-ink text-lime" : "text-ink hover:text-teal"
                    }`}
                  >
                    {item.label}
                    {!isActive(item.href) && (
                      <span
                        aria-hidden
                        className="absolute inset-x-3 bottom-1 h-0.5 origin-left scale-x-0 rounded-full bg-teal transition-transform duration-300 group-hover:scale-x-100 rtl:origin-right"
                      />
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a href={site.companyProfileUrl} className="btn btn-lime hidden whitespace-nowrap sm:inline-flex">
              <FaRegAddressCard className="size-4" aria-hidden />
              {labels.companyProfile}
            </a>
            <button
              type="button"
              className="flex size-12 items-center justify-center rounded-full bg-ink text-lg text-lime lg:hidden"
              aria-label={menuOpen ? labels.closeMenu : labels.openMenu}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <FaXmark /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              className="on-dark absolute inset-x-4 sm:inset-x-5 top-full max-h-[calc(100svh-132px)] overflow-y-auto rounded-3xl bg-ink text-white shadow-2xl lg:hidden"
              aria-label={labels.mainMenu}
              initial={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(-12px)" }}
              animate={{ opacity: 1, transform: "translateY(0px)" }}
              exit={{ opacity: 0, transform: reduce ? "translateY(0px)" : "translateY(-12px)" }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <ul className="p-4 font-display text-[19px] font-semibold">
                {nav.map((item) => (
                  <li key={item.key}>
                    <Link
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className={`block border-b border-white/10 px-2 py-3 ${isActive(item.href) ? "text-lime" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
                <li className="pt-4 sm:hidden">
                  <a href={site.companyProfileUrl} className="btn btn-lime">
                    <FaRegAddressCard className="size-4" aria-hidden />
                    {labels.companyProfile}
                  </a>
                </li>
                <li className="pt-4 sm:hidden">
                  <a href={`mailto:${site.email}`} className="flex items-center gap-2 px-2 font-sans text-sm font-normal text-white/80">
                    <FaRegEnvelope aria-hidden /> {site.email}
                  </a>
                </li>
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
