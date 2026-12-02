import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Portrait Photography",
  description: `Portrait photography by ${SITE.name} in Vijayapura, Karnataka — bridal, groom, individual and couple portraits.`,
};

export default function StudioPortraits() {
  const category = getCategoryBySlug("portraits");
  const service = services.find((item) => item.category === "portrait");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Portrait Photography"
        title="Portrait Photography"
        lede={
          service?.description ??
          "Bridal, groom, individual and couple portraits composed with patience and lit with purpose."
        }
      />

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="portrait-gallery">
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
        title="Planning a portrait session?"
        description="Share your vision — studio or outdoor session, we will respond on WhatsApp."
      />
    </main>
  );
}
