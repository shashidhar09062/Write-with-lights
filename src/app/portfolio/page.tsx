import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import PortfolioExplorer from "@/components/portfolio-explorer";
import WhatsAppCta from "@/components/whatsapp-cta";
import { photoCategories } from "@/data/photos";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "The exhibition-style portfolio of WRITE WITH LIGHT PHOTOGRAPHY — original weddings, pre-weddings, portraits, fashion and events photography.",
};

export default function Portfolio() {
  const photographyPhotos = [
    ...photoCategories.wedding.photos,
    ...photoCategories["pre-weddings"].photos,
    ...photoCategories.portrait.photos,
    ...photoCategories.fashion.photos,
    ...photoCategories.event.photos,
  ];

  const categories = [
    { slug: "weddings", label: "Weddings" },
    { slug: "pre-weddings", label: "Pre-Weddings" },
    { slug: "portraits", label: "Portraits" },
    { slug: "fashion", label: "Fashion" },
    { slug: "events", label: "Events" },
  ];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Portfolio"
        title="The Exhibition"
        lede="An original photography collection — full frames, editorial compositions and quiet moments, curated for the eyes."
      />

      <section className="bg-ink-2 py-20 sm:py-28" aria-label="Complete photography collection">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <PortfolioExplorer photos={photographyPhotos} categories={categories} />
        </div>
      </section>

      <WhatsAppCta
        title="See your story in our light."
        description="Browse the complete collection or start a new story with the studio."
      />
    </main>
  );
}
