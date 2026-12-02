import type { Metadata } from "next";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { getCategoryBySlug } from "@/data/photos";
import { services } from "@/data/business";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Wedding Photography",
  description: `Wedding photography by ${SITE.name} in Vijayapura, Karnataka — complete cinematic coverage from ceremony to celebration.`,
};

export default function StudioWeddings() {
  const category = getCategoryBySlug("weddings");
  const service = services.find((item) => item.id === "wedding");

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Wedding Photography"
        title="Wedding Photography"
        lede={
          service?.description ??
          "Complete cinematic wedding coverage — ceremonies, portraits and celebrations captured with light."
        }
      />

      {service ? (
        <section className="bg-ink py-16 sm:py-24" aria-labelledby="wedding-includes">
          <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
            <SectionHeading
              eyebrow="What's Included"
              title={service.tagline}
              lede={service.description}
            />
            <ul className="mt-10 grid gap-4 sm:grid-cols-2">
              {service.highlights.map((highlight) => (
                <li key={highlight} className="rounded-sm border border-ink-3 bg-ink-2 p-6">
                  <p className="font-serif text-xl text-ivory">{highlight}</p>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
              >
                Enquire for Wedding Coverage
              </Link>
              <Link
                href="/portfolio/weddings"
                className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
              >
                View Wedding Gallery
              </Link>
            </div>
          </div>
        </section>
      ) : null}

      {category ? (
        <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="wedding-gallery">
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

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="wedding-cta">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="h-px w-16 bg-gold" aria-hidden="true" />
          <h2 className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl">
            Your wedding deserves a visual language.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-mist">
            From the ceremony details to the final dance, the studio builds a
            coverage plan around your story.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
          >
            Start an Enquiry
          </Link>
        </div>
      </section>

      <WhatsAppCta
        title="Tell us about your wedding."
        description="Share your date, venue and coverage expectations — the studio will respond on WhatsApp."
      />
    </main>
  );
}
