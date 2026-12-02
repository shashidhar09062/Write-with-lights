import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import HeroCarousel from "@/components/hero-carousel";
import Gallery from "@/components/gallery";
import SectionHeading from "@/components/section-heading";
import ServiceRow from "@/components/service-row";
import WhatsAppCta from "@/components/whatsapp-cta";
import { photoCategories, photos, type PhotoMeta } from "@/data/photos";
import { services } from "@/data/business";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE.name} — Photography Studio & Academy`,
  description: SITE.description,
};

export default function Home() {
  const featuredPhotos = (Object.values(photos) as PhotoMeta[])
    .filter((photo) => photo.featured && photo.categories[0] !== "founder")
    .sort((a, b) => Number(Boolean(b.hero)) - Number(Boolean(a.hero)))
    .slice(0, 4);

  const heroPhoto = photos["pre-weddings/IMG_2998.JPG.jpeg"];

  const founderPhoto =
    photos["founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).jpeg"];

  const brandPhoto =
    photos["portraits/EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.jpeg"];

  return (
    <main id="main-content">
      <HeroCarousel photos={featuredPhotos} />

      {/* Brand introduction — soft editorial surface for tonal contrast */}
      <section className="bg-parchment py-24 text-espresso sm:py-32" aria-labelledby="homepage-intro">
        <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-24">
          <div className="relative aspect-[4/5] overflow-hidden bg-espresso">
            <Image
              src={brandPhoto?.src ?? "/photos/portraits/EB39FB7B-5B5E-4C39-B27B-31BA2D962EBA.JPG.webp"}
              alt={brandPhoto?.alt ?? "Considered portrait photograph by WRITE WITH LIGHT PHOTOGRAPHY"}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              quality={80}
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute bottom-6 left-6 h-px w-20 bg-gold-2" />
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.34em] text-bronze uppercase">
              The House
            </p>
            <h2 id="homepage-intro" className="mt-6 max-w-3xl font-serif text-4xl leading-[1.08] text-espresso sm:text-5xl lg:text-6xl">
              We keep the feeling, <em className="italic text-bronze">not just the frame.</em>
            </h2>
            <p className="mt-8 max-w-2xl text-base leading-relaxed text-espresso/75 sm:text-lg">
              WRITE WITH LIGHT PHOTOGRAPHY is a Vijayapura studio and academy built on a
              simple belief — that a photograph should hold the atmosphere of a moment,
              not merely record that it happened.
            </p>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-espresso/70">
              From the quiet geometry of a wedding morning to the discipline of a studio
              light, every frame is made with patience, restraint and an eye for story.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                href="/studio"
                className="inline-flex h-14 items-center justify-center rounded-sm bg-espresso px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-wine"
              >
                Discover the Studio
              </Link>
              <Link
                href="/about"
                className="inline-flex h-14 items-center justify-center rounded-sm border border-bronze/50 px-8 text-xs font-semibold tracking-[0.2em] text-espresso uppercase transition-colors hover:border-bronze hover:text-bronze-2"
              >
                Our Philosophy
              </Link>
            </div>
            <p className="mt-12 border-t border-bronze/30 pt-6 font-serif text-xl italic text-bronze-2">
              “Light is the first thing we listen to.”
            </p>
          </div>
        </div>
      </section>

      {/* Selected photography showcase */}
      <section className="bg-ink py-24 sm:py-32">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Selected Work"
            title="Moments we never planned to miss."
            lede="A small selection from the studio's original collection — weddings, pre-weddings and portraits, all captured on location."
          />
          <div className="mt-14">
            <Gallery photos={featuredPhotos} />
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
            >
              View the Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Studio + Academy — two deliberately different visual languages */}
      <section className="bg-ink-2 py-24 sm:py-32" aria-label="Studio and academy divisions">
        <div className="mx-auto grid max-w-[1600px] gap-6 px-5 sm:px-8 lg:grid-cols-2 lg:gap-8">
          <Link
            href="/studio"
            className="group relative min-h-[440px] overflow-hidden bg-ink lg:min-h-[580px]"
          >
            <Image
              src={heroPhoto?.src ?? "/photos/pre-weddings/IMG_2998.JPG.webp"}
              alt={heroPhoto?.alt ?? "Cinematic pre-wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-ink/65" />
            <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.32em] text-gold-2 uppercase">
                  Division One
                </p>
                <span className="h-px w-14 bg-gold/70" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-serif text-4xl text-ivory sm:text-5xl">The Studio</h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-ivory/85">
                  Weddings, pre-weddings, portraits, fashion and events — captured with
                  light as the director.
                </p>
                <span className="mt-8 inline-block text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                  Enter the Studio →
                </span>
              </div>
            </div>
          </Link>

          <Link
            href="/academy"
            className="group relative min-h-[440px] overflow-hidden bg-parchment text-espresso lg:min-h-[580px]"
          >
            <div className="absolute inset-y-0 right-0 w-[52%]">
              <Image
                src="/photos/academy/Cinematic Studio Portrait Workshop-2.webp"
                alt="Academy illustration: cinematic studio portrait workshop"
                fill
                sizes="(max-width: 1024px) 100vw, 26vw"
                quality={80}
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </div>
            <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[62%] bg-parchment/95" />
            <div className="absolute inset-0 flex flex-col justify-between p-8 sm:p-12">
              <div className="flex items-center justify-between">
                <p className="text-xs font-semibold tracking-[0.32em] text-bronze uppercase">
                  Division Two
                </p>
                <span className="h-px w-14 bg-bronze/60" aria-hidden="true" />
              </div>
              <div className="max-w-[58%]">
                <h2 className="font-serif text-4xl text-espresso sm:text-5xl">The Academy</h2>
                <p className="mt-4 text-sm leading-relaxed text-espresso/75">
                  Practical photography education for beginners and working photographers —
                  from exposure to colour.
                </p>
                <span className="mt-8 inline-block text-xs font-semibold tracking-[0.24em] text-bronze-2 uppercase">
                  Explore Learning →
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Photography services */}
      <section className="bg-ink py-24 sm:py-32" aria-labelledby="homepage-services">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Studio"
            title="Practices built on craft."
            lede="Five disciplines. One standard — light handled with intention."
          />
          <div className="mt-14 divide-y divide-ink-3 rounded-sm border border-ink-3">
            {services.map((service, index) => (
              <ServiceRow key={service.id} service={service} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Academy introduction */}
      <section className="bg-ink-2 py-24 sm:py-32" aria-labelledby="homepage-academy">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3">
            <Image
              src="/photos/academy/Golden Hour Photography Workshop-3.webp"
              alt="Academy illustration: golden hour photography workshop"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="The Academy"
              title="Teaching the craft, not just the camera."
              lede="Short, practical, feedback-led sessions that turn camera knowledge into visual craft — from photography fundamentals to colour grading."
            />
            <Link
              href="/academy"
              className="mt-8 inline-flex h-14 w-fit items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
            >
              Explore the Academy
            </Link>
          </div>
        </div>
      </section>

      {/* Founder story */}
      <section className="bg-ink py-24 sm:py-32" aria-labelledby="homepage-founder">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3">
            <Image
              src={founderPhoto?.src ?? "/photos/founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (2).webp"}
              alt={founderPhoto?.alt ?? "Founder portrait captured by WRITE WITH LIGHT Photography"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="Founder"
              title="Girish Payani"
              lede="The photographer behind the camera and the teacher behind the academy — based in Vijayapura, Karnataka, India."
            />
            <p className="mt-8 text-base leading-relaxed text-mist">
              WRITE WITH LIGHT PHOTOGRAPHY began with a simple belief — that the most important
              moments of a life deserve photographs handled with patience, light and craft.
            </p>
          </div>
        </div>
      </section>

      {/* Featured collections */}
      <section className="bg-ink-2 py-24 sm:py-32" aria-labelledby="homepage-collections">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Portfolio"
            title="Collections worth remembering."
            lede="Four exhibition walls of original photography from the studio."
          />
          <div className="mt-14 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
            {(
              [
                { slug: "weddings", category: "wedding" },
                { slug: "pre-weddings", category: "pre-weddings" },
                { slug: "portraits", category: "portrait" },
                { slug: "fashion", category: "fashion" },
              ] as const
            ).map(({ slug, category }, index) => {
              const photoCategory = photoCategories[category];
              const photo = photoCategory?.photos[0];
              if (!photoCategory || !photo) return null;
              return (
                <Link
                  key={slug}
                  href={`/portfolio/${slug}`}
                  className={`group relative overflow-hidden bg-ink ${
                    index === 0 ? "aspect-[4/5] lg:row-span-2 lg:aspect-auto" : "aspect-[4/3]"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    quality={80}
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-ink/45 transition-colors group-hover:bg-ink/25" />
                  <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
                    <p className="text-xs font-semibold tracking-[0.32em] text-gold-2 uppercase">Collection</p>
                    <h3 className={`mt-2 font-serif text-ivory ${index === 0 ? "text-3xl sm:text-4xl" : "text-2xl"}`}>
                      {photoCategory.label}
                    </h3>
                    <p className="mt-2 text-xs tracking-[0.18em] text-ivory/70 uppercase">
                      {photoCategory.photos.length} photographs
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Link
              href="/portfolio"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
            >
              Enter the Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* Instagram connection */}
      <section className="bg-espresso py-20 sm:py-28" aria-labelledby="homepage-instagram">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.85fr] lg:gap-24">
          <div>
            <p className="text-xs font-semibold tracking-[0.34em] text-gold-2 uppercase">
              Follow the Light
            </p>
            <h2 id="homepage-instagram" className="mt-5 max-w-2xl font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl">
              The story continues <em className="italic text-gold">between the frames.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-mist">
              Behind-the-scenes moments, recent frames and small studies in light —
              shared on Instagram as the work happens.
            </p>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-9 inline-flex h-14 items-center justify-center rounded-sm border border-bronze px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold-2 hover:text-gold-2"
            >
              {SITE.instagramHandle} ↗
            </a>
          </div>
          <div className="relative">
            <div className="absolute -bottom-4 -right-4 hidden h-full w-full border border-bronze/50 sm:block" aria-hidden="true" />
            <div className="relative aspect-[5/4] overflow-hidden bg-ink">
              <Image
                src={photoCategories.fashion.photos[0]?.src ?? "/photos/fashion/IMG_0001.JPG.webp"}
                alt={photoCategories.fashion.photos[0]?.alt ?? "Editorial fashion photograph by WRITE WITH LIGHT PHOTOGRAPHY"}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                quality={80}
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <WhatsAppCta
        title="Have a story to light?"
        description="Tell us about your wedding, portrait session or academy interest — we will respond on WhatsApp."
      />
    </main>
  );
}
