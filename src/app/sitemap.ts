import type { MetadataRoute } from "next";

const SITE_URL = "https://write-with-light.photography";

const ROUTES: Array<{ path: string; priority: number; changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"] }> = [
  { path: "/", priority: 1, changeFrequency: "weekly" },
  { path: "/studio", priority: 0.9, changeFrequency: "monthly" },
  { path: "/studio/weddings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/studio/pre-weddings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/studio/portraits", priority: 0.8, changeFrequency: "monthly" },
  { path: "/studio/fashion", priority: 0.7, changeFrequency: "monthly" },
  { path: "/studio/events", priority: 0.7, changeFrequency: "monthly" },
  { path: "/portfolio", priority: 0.9, changeFrequency: "weekly" },
  { path: "/portfolio/weddings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio/pre-weddings", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio/portraits", priority: 0.8, changeFrequency: "monthly" },
  { path: "/portfolio/fashion", priority: 0.7, changeFrequency: "monthly" },
  { path: "/portfolio/events", priority: 0.7, changeFrequency: "monthly" },
  { path: "/academy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/academy/courses", priority: 0.8, changeFrequency: "monthly" },
  { path: "/academy/courses/photography-fundamentals", priority: 0.6, changeFrequency: "monthly" },
  { path: "/academy/courses/wedding-photography", priority: 0.6, changeFrequency: "monthly" },
  { path: "/academy/courses/videography-cinematography", priority: 0.6, changeFrequency: "monthly" },
  { path: "/academy/courses/studio-photography-lighting", priority: 0.6, changeFrequency: "monthly" },
  { path: "/academy/courses/video-editing", priority: 0.6, changeFrequency: "monthly" },
  { path: "/academy/courses/colour-grading", priority: 0.6, changeFrequency: "monthly" },
  { path: "/about", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.3, changeFrequency: "yearly" },
  { path: "/terms-and-conditions", priority: 0.3, changeFrequency: "yearly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map(({ path, priority, changeFrequency }) => ({
    url: `${SITE_URL}${path}`,
    lastModified: new Date(),
    changeFrequency,
    priority,
  }));
}
