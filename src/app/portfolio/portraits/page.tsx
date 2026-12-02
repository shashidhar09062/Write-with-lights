import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import MasonryGallery from "@/components/masonry-gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";

export const metadata: Metadata = {
  title: "Portrait Photography",
  description: `Portrait photography portfolio from WRITE WITH LIGHT PHOTOGRAPHY — original portrait photographs.`,
};

export default function PortfolioPortraits() {
  const category = getCategoryBySlug("portraits");
  const service = services.find((item) => item.category === "portrait");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Portrait Photography"
        title="Portrait Photography"
        lede={category?.tagline ?? "Original portrait photographs from the studio collection."}
      />

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="portfolio-portrait-gallery">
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
        <section className="bg-ink py-20 sm:py-28" aria-labelledby="portfolio-portrait-service">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <SectionHeading eyebrow="The Studio" title={service.title} lede={service.description} />
            <a
              href={service.studioRoute}
              className="mt-10 inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
            >
              Explore Portrait Services
            </a>
          </div>
        </section>
      ) : null}

      <WhatsAppCta
        title="Planning a portrait session?"
        description="Browse the collection and share your vision — studio or outdoor."
      />
    </main>
  );
}
