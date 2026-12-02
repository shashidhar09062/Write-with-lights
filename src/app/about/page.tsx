import type { Metadata } from "next";
import Image from "next/image";
import PageHero from "@/components/page-hero";
import SectionHeading from "@/components/section-heading";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description: `About ${SITE.name} and founder Girish Payani — photography philosophy, studio story and academy philosophy from Vijayapura, Karnataka.`,
};

export default function About() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="About"
        title="Light, story, restraint."
        lede="WRITE WITH LIGHT PHOTOGRAPHY is a Vijayapura studio and academy devoted to photographing life as it is meant to be told — beautifully, honestly, memorably."
      />

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="about-story">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3">
            <Image
              src="/photos/weddings/IMG_3177.JPG.jpeg"
              alt="Cinematic wedding photograph captured in dramatic light by WRITE WITH LIGHT Photography"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center">
            <SectionHeading
              eyebrow="The Studio Story"
              title="A small studio with a long lens."
              lede="The studio began with a simple practice — waiting for the right light, and then writing the moment well."
            />
            <p className="mt-8 text-base leading-relaxed text-mist">
              Based in Vijayapura, Karnataka, WRITE WITH LIGHT PHOTOGRAPHY works with
              weddings, pre-weddings, portraits, fashion and events. The visual
              approach is cinematic but restrained: light leads, composition follows,
              and nothing competes with the story.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="about-founder">
        <div className="mx-auto grid max-w-[1200px] gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3">
            <Image
              src="/photos/founder/WhatsApp Image 2026-11-21 at 6.05.34 PM (1).jpeg"
              alt="Girish Payani, founder of WRITE WITH LIGHT PHOTOGRAPHY, holding a camera"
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
              lede="The photographer behind the camera and the teacher behind the academy."
            />
            <p className="mt-8 text-base leading-relaxed text-mist">
              Girish Payani is the founder of WRITE WITH LIGHT PHOTOGRAPHY. His
              philosophy — that light is the story and restraint is the craft —
              carries through the studio's photography and the academy's teaching.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="about-academy">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="The Academy Philosophy"
            title="Teaching the craft, not just the camera."
            lede="The Academy turns years of seeing into something teachable — short practical sessions, image review and hands-on exercises."
          />
          <p className="mt-8 max-w-3xl text-base leading-relaxed text-mist">
            From photography fundamentals to wedding photography, videography,
            studio lighting, video editing and colour grading, the Academy covers the
            full arc of photographic craft. Course specifics are shared directly by
            the academy team.
          </p>
          <a
            href="/academy"
            className="mt-10 inline-flex h-14 items-center justify-center rounded-sm border border-ink-3 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold hover:text-gold-2"
          >
            Explore the Academy
          </a>
        </div>
      </section>

      <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="about-location">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading eyebrow="Visit" title="Vijayapura, Karnataka, India" />
          <p className="mt-8 max-w-2xl text-base leading-relaxed text-mist">
            WRITE WITH LIGHT PHOTOGRAPHY operates from Vijayapura, Karnataka,
            India. Studio sessions and on-location shoots are planned directly with
            clients.
          </p>
        </div>
      </section>
    </main>
  );
}
