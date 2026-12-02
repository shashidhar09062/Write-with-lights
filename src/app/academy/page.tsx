import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/page-hero";
import SectionHeading from "@/components/section-heading";
import WhatsAppCta from "@/components/whatsapp-cta";
import { courses } from "@/data/courses";
import { photoCategories } from "@/data/photos";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Photography Academy",
  description: `The ${SITE.name} Photography Academy — practical photography education for beginners and working photographers.`,
};

export default function Academy() {
  const academyPhotos = photoCategories.academy.photos;
  const academyCaptions = [
    "Studio portrait workshop",
    "Golden hour field session",
    "Warm studio workshop",
  ];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Division Two"
        title="The Academy"
        lede="Practical photography education by WRITE WITH LIGHT — for beginners, working photographers and storytellers who want to master light on purpose."
      />

      <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="academy-intro">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Why Learn"
            title="Great photography is taught, not only caught."
            lede="Short, practical, feedback-led sessions that turn camera knowledge into visual craft."
          />
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {[
              { title: "Practical first", text: "Every concept is tied to a shoot, exercise or review." },
              { title: "Light focused", text: "Light is taught as the core creative force." },
              { title: "Craft over gear", text: "Foundations before accessories, principles before brands." },
            ].map((item) => (
              <div key={item.title} className="rounded-sm border border-ink-3 bg-ink-2 p-8">
                <h3 className="font-serif text-2xl text-ivory">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-mist">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="academy-catalogue">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Course Catalogue"
            title="Courses for every stage of the journey."
            lede="Six proposed course categories — details such as schedules, fees and instructors are confirmed directly by the academy team."
          />
          <div className="mt-14 border-t border-ink-3">
            {courses.map((course, index) => (
              <Link
                key={course.slug}
                href={`/academy/courses/${course.slug}`}
                className="group grid gap-3 border-b border-ink-3 py-8 transition-colors hover:bg-ink-2/60 sm:grid-cols-[3rem_1fr_auto] sm:items-baseline sm:gap-8 sm:px-2"
              >
                <span className="font-serif text-xl text-gold-2">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-ivory transition-colors group-hover:text-gold-2 sm:text-3xl">
                    {course.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">{course.tagline}</p>
                </div>
                <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                  View Course
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="academy-visuals">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Inside the Academy"
            title="The visual language of the classroom."
            lede="Illustrations for the academy's studio, field and post-production themes. These are educational visuals — not photographs of students or instructors."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {academyPhotos.map((photo, index) => (
              <figure key={photo.src}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-ink-3">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    quality={80}
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 text-xs tracking-[0.2em] text-mist uppercase">
                  Illustration — {academyCaptions[index] ?? "Academy teaching visual"}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20 sm:py-28" aria-labelledby="academy-faq">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <SectionHeading eyebrow="FAQ" title="Questions, answered simply." />
          <div className="mt-12 divide-y divide-ink-3 rounded-sm border border-ink-3">
            {[
              {
                q: "Do I need prior photography experience?",
                a: "Beginner courses start from fundamentals. Working photographers can join foundation modules directly.",
              },
              {
                q: "Are the courses live or self-paced?",
                a: "Course delivery format will be announced by the academy team.",
              },
              {
                q: "Will I receive a certificate?",
                a: "Certificates and instructor qualifications are not yet announced.",
              },
            ].map((faq) => (
              <details key={faq.q} className="group p-6 sm:p-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-ivory [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <span className="text-gold-2" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-mist">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <WhatsAppCta
        title="Interested in the Academy?"
        description="Enquiries for academy courses are welcomed on WhatsApp."
      />
    </main>
  );
}
