import type { Dictionary } from "@/i18n/dictionaries/en";

/** Site pages. Paths are prefixed with the language. */
export const routes = {
  home: "",
  about: "/about",
  services: "/services",
  homeFoundation: "/home-foundation",
  projects: "/projects",
  contact: "/contact",
} as const;

export type RouteKey = keyof typeof routes;

export function localHref(lang: string, key: RouteKey) {
  return `/${lang}${routes[key]}`;
}

export const navOrder: RouteKey[] = ["home", "about", "services", "homeFoundation", "projects", "contact"];

export type NavLink = { key: RouteKey; label: string; href: string };

export function buildNav(lang: string, dict: Dictionary): NavLink[] {
  return navOrder.map((key) => ({ key, label: dict.nav[key], href: localHref(lang, key) }));
}

export function contractingHref(lang: string) {
  return `/${lang}/services/contracting-construction`;
}

export function eventHref(lang: string) {
  return `/${lang}/services/event-management`;
}

export function exhibitionHref(lang: string) {
  return `/${lang}/services/exhibition-services`;
}

export function internationalEventsHref(lang: string) {
  return `/${lang}/solutions/international-event-planning`;
}

export function seminarsHref(lang: string) {
  return `/${lang}/solutions/seminar-workshop-organization`;
}

export function exhibitionConferencesHref(lang: string) {
  return `/${lang}/solutions/exhibition-conference-organization`;
}

export function standProductionHref(lang: string) {
  return `/${lang}/solutions/stand-booth-production`;
}

export function eventOpeningsHref(lang: string) {
  return `/${lang}/solutions/event-openings`;
}

export function ledScreensHref(lang: string) {
  return `/${lang}/solutions/led-screen-rentals`;
}

export function avSystemHref(lang: string) {
  return `/${lang}/solutions/av-system`;
}

export function hospitalityHref(lang: string) {
  return `/${lang}/solutions/hospitality`;
}

export function groupActivitiesHref(lang: string) {
  return `/${lang}/solutions/group-activities`;
}

export function theatresHref(lang: string) {
  return `/${lang}/solutions/theatres`;
}

export function eventPlanningHref(lang: string) {
  return `/${lang}/solutions/event-management`;
}

export function boothIndustryHref(lang: string) {
  return `/${lang}/solutions/booth-industry`;
}
