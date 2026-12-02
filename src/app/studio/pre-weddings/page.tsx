import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pre-Wedding Photography",
  description: `Pre-wedding photography by ${SITE.name} in Vijayapura, Karnataka — intimate studio and destination pre-wedding sessions.`,
};

export default function StudioPreWeddings() {
  const category = getCategoryBySlug("pre-weddings");
  const service = services.find((item) => item.id === "pre-weddings");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Pre-Wedding Photography"
        title="Pre-Wedding Photography"
        lede={
          service?.description ??
          "Pre-wedding sessions that hold the quiet before the vows — cinematic, personal, unhurried."
        }
      />

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="pre-wedding-gallery">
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
        title="Planning your pre-wedding story?"
        description="Share your preferred location or studio setting — the studio will respond on WhatsApp."
      />
    </main>
  );
}
