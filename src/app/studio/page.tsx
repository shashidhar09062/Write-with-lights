import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page-hero";
import ServiceRow from "@/components/service-row";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { services } from "@/data/business";
import { photos } from "@/data/photos";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photography Studio",
  description: `The ${SITE.name} photography studio in Vijayapura, Karnataka — wedding, pre-wedding, portrait, fashion and event photography.`,
};

export default function Studio() {
  const studioPhoto = photos["weddings/IMG_3177.JPG.jpeg"];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Division One"
        title="The Studio"
        lede="A Vijayapura photography studio devoted to cinematic weddings, considered portraits and editorial fashion — with a disciplined approach to light."
      />

      <section className="bg-parchment py-16 text-espresso sm:py-24" aria-labelledby="studio-manifesto">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold tracking-[0.34em] text-bronze uppercase">
              Our Approach
            </p>
            <h2 id="studio-manifesto" className="mt-5 font-serif text-4xl leading-[1.08] sm:text-5xl">
              Photographs that hold <em className="italic text-bronze">the atmosphere.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso/75">
              We work with available light, patient observation and a restrained editorial
              eye. The result is a collection that feels like the day itself — warm,
              unhurried and unmistakably yours.
            </p>
            <div className="mt-10 flex items-center gap-4">
              <span className="h-px w-12 bg-bronze" aria-hidden="true" />
              <p className="text-xs tracking-[0.24em] text-bronze-2 uppercase">
                Five disciplines · One standard
              </p>
            </div>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden bg-ink">
            <Image
              src={studioPhoto?.src ?? "/photos/weddings/IMG_3177.JPG.jpeg"}
              alt={studioPhoto?.alt ?? "Wedding photograph by WRITE WITH LIGHT PHOTOGRAPHY"}
              fill
              sizes="(max-width: 1024px) 100vw, 55vw"
              quality={80}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="studio-services">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Practices"
            title="Five disciplines. One standard."
            lede="Each practice is led by the same craft: light handled with intention, story told without clutter."
          />
          <div className="mt-14 divide-y divide-ink-3 rounded-sm border border-ink-3">
            {services.map((service, index) => (
              <ServiceRow key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCta
        title="Ready to write your story in light?"
        description="Tell the studio about your wedding, portrait session or creative project — the enquiry team responds on WhatsApp."
      />
    </main>
  );
}
