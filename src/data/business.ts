import { SITE } from "@/lib/site";
import type { PhotoCategory } from "./photos";

export interface Service {
  id: string;
  title: string;
  /** Studio collection route, e.g. /studio/weddings */
  studioRoute: string;
  /** Portfolio collection route, e.g. /portfolio/weddings */
  portfolioRoute: string;
  /** Portfolio category key used for the gallery. */
  category: PhotoCategory;
  tagline: string;
  description: string;
  highlights: string[];
}

export const services: Service[] = [
  {
    id: "wedding",
    title: "Wedding Photography",
    studioRoute: "/studio/weddings",
    portfolioRoute: "/portfolio/weddings",
    category: "wedding",
    tagline: "Full-day cinematic coverage of your wedding.",
    description:
      "From the first look to the last dance, WRITE WITH LIGHT documents your wedding as a complete visual story. Cinematic coverage, considered lighting and editorial composition for ceremonies, portraits and celebrations.",
    highlights: [
      "Full-day wedding coverage",
      "Cinematic ceremony documentation",
      "Wedding portrait sessions",
      "High-resolution storytelling",
    ],
  },
  {
    id: "pre-weddings",
    title: "Pre-Wedding Photography",
    studioRoute: "/studio/pre-weddings",
    portfolioRoute: "/portfolio/pre-weddings",
    category: "pre-weddings",
    tagline: "Quiet pre-wedding moments in cinematic light.",
    description:
      "Pre-wedding photography that feels intimate and unhurried — studio sessions, destination elopement sets and portrait-led storytelling before the wedding day.",
    highlights: [
      "Studio pre-wedding sessions",
      "Destination pre-wedding shoots",
      "Portrait-led storytelling",
      "Light and location styling",
    ],
  },
  {
    id: "portrait",
    title: "Portrait Photography",
    studioRoute: "/studio/portraits",
    portfolioRoute: "/portfolio/portraits",
    category: "portrait",
    tagline: "Bridal, groom, individual and couple portraits in cinematic light.",
    description:
      "Portrait photography for weddings, individuals and couples — composed with patience, lit with purpose and finished with editorial restraint.",
    highlights: [
      "Bridal and groom portraits",
      "Couple portraits",
      "Individual portrait sessions",
      "Studio and outdoor sessions",
    ],
  },
  {
    id: "fashion",
    title: "Fashion Photography",
    studioRoute: "/studio/fashion",
    portfolioRoute: "/portfolio/fashion",
    category: "fashion",
    tagline: "Editorial fashion photography with strong light and composition.",
    description:
      "Fashion editorial work shaped by light, texture and composition — created for lookbooks, editorials and creative campaigns that need visual intensity.",
    highlights: [
      "Editorial fashion concepts",
      "Lookbook photography",
      "Creative campaign imagery",
      "Studio and location styling",
    ],
  },
  {
    id: "event",
    title: "Event Photography",
    studioRoute: "/studio/events",
    portfolioRoute: "/portfolio/events",
    category: "event",
    tagline: "Candid coverage of celebrations and events.",
    description:
      "Event and celebration photography using available light and fast storytelling for moments that matter.",
    highlights: [
      "Candid event coverage",
      "Celebration documentation",
      "Available-light photography",
      "Fast turnaround storytelling",
    ],
  },
];

export const serviceCategories = services;

export const contactDetails = {
  phoneDisplay: SITE.whatsappDisplay,
  phoneE164: SITE.whatsappE164,
  whatsappUrl: `https://wa.me/${SITE.whatsappE164}`,
  instagramUrl: SITE.instagramUrl,
  instagramHandle: SITE.instagramHandle,
  location: SITE.address,
};
