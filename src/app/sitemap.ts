import type { MetadataRoute } from "next";
import { ROOMS } from "@/data/rooms";
import { DINING_VENUES } from "@/data/dining";
import { SPA_TREATMENTS } from "@/data/spa";
import { EXPERIENCES } from "@/data/experiences";
import { SPECIAL_OFFERS } from "@/data/offers";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://sereva.fortpixel.com";

  const staticRoutes = [
    "",
    "/about",
    "/rooms",
    "/dining",
    "/spa",
    "/experiences",
    "/amenities",
    "/offers",
    "/gallery",
    "/availability",
    "/booking",
    "/booking-confirmation",
    "/my-stay",
    "/journal",
    "/contact",
    "/faq",
    "/privacy",
    "/terms",
    "/reservation-policy",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-04"),
  }));

  const dynamicRoutes = [
    ...ROOMS.map((r) => `/rooms/${r.slug}`),
    ...DINING_VENUES.map((d) => `/dining/${d.slug}`),
    ...SPA_TREATMENTS.map((s) => `/spa/${s.slug}`),
    ...EXPERIENCES.map((e) => `/experiences/${e.slug}`),
    ...SPECIAL_OFFERS.map((o) => `/offers/${o.slug}`),
    ...JOURNAL_ARTICLES.map((j) => `/journal/${j.slug}`),
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date("2026-12-04"),
  }));

  return [...staticRoutes, ...dynamicRoutes];
}
