import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Fashion Photography",
  description: `Fashion photography by ${SITE.name} in Vijayapura, Karnataka — editorial fashion photography with strong light and composition.`,
};

export default function StudioFashion() {
  const category = getCategoryBySlug("fashion");
  const service = services.find((item) => item.id === "fashion");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Fashion Photography"
        title="Fashion Photography"
        lede={
          service?.description ??
          "Editorial fashion photography shaped by light, texture and composition."
        }
      />

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="fashion-gallery">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
            <SectionHeading
              eyebrow="Original Collection"
              title={category.label}
              lede={category.tagline}
            />
            <p className="mt-4 text-sm tracking-[0.2em] text-mist uppercase">
              {category.photos.length} photographs
            </p>
            <div className="mt-10">
              <Gallery photos={category.photos} />
            </div>
          </div>
        </section>
      ) : null}

      <WhatsAppCta
        title="Planning a fashion story?"
        description="Share your concept — editorial, lookbook or campaign — the studio will respond on WhatsApp."
      />
    </main>
  );
}
