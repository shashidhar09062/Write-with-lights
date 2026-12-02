import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import MasonryGallery from "@/components/masonry-gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";

export const metadata: Metadata = {
  title: "Fashion Photography",
  description: `Fashion photography portfolio from WRITE WITH LIGHT PHOTOGRAPHY — original fashion editorial photographs.`,
};

export default function PortfolioFashion() {
  const category = getCategoryBySlug("fashion");
  const service = services.find((item) => item.category === "fashion");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Fashion Photography"
        title="Fashion Photography"
        lede={category?.tagline ?? "Original fashion editorial photographs from the studio collection."}
      />

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="portfolio-fashion-gallery">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
            <SectionHeading eyebrow="Collection" title={category.label} lede={category.tagline} />
            <p className="mt-4 text-sm tracking-[0.2em] text-mist uppercase">
              {category.photos.length} photographs
            </p>
            <div className="mt-10">
              <MasonryGallery photos={category.photos} />
            </div>
          </div>
        </section>
      ) : null}

      {service ? (
        <section className="bg-ink py-20 sm:py-28" aria-labelledby="portfolio-fashion-service">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <SectionHeading eyebrow="The Studio" title={service.title} lede={service.description} />
            <a
              href={service.studioRoute}
              className="mt-10 inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
            >
              Explore Fashion Services
            </a>
          </div>
        </section>
      ) : null}

      <WhatsAppCta
        title="Planning a fashion story?"
        description="Browse the collection and share your concept — editorial, lookbook or campaign."
      />
    </main>
  );
}
