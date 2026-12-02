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
  title: "Academy Courses",
  description: `Photography courses by ${SITE.name} — fundamentals, wedding photography, videography, studio lighting, video editing and colour grading.`,
};

export default function AcademyCourses() {
  const academyIllustration = photoCategories.academy.photos[0];

  return (
    <main id="main-content">
      <PageHero
        eyebrow="Academy"
        title="Course Catalogue"
        lede="Proposed courses for photographers and storytellers — schedules, fees and instructor details are shared directly by the academy team."
      />

      <section className="bg-ink-2 py-20 sm:py-28" aria-labelledby="academy-course-list">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <SectionHeading
            eyebrow="Courses"
            title="Find your next frame."
            lede="Six areas of study. Choose a direction, then speak with the academy team about the current format."
          />
          <div className="mt-14 border-t border-ink-3">
            {courses.map((course, index) => (
              <Link
                key={course.slug}
                href={`/academy/courses/${course.slug}`}
                className="group grid gap-3 border-b border-ink-3 py-8 transition-colors hover:bg-ink/40 sm:grid-cols-[4rem_1fr_auto] sm:items-baseline sm:gap-8 sm:px-2"
              >
                <span className="font-serif text-xl text-bronze">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-serif text-2xl text-ivory transition-colors group-hover:text-gold-2 sm:text-3xl">
                    {course.title}
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
                    {course.tagline}
                  </p>
                </div>
                <span className="text-xs font-semibold tracking-[0.24em] text-gold uppercase">
                  View Course
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-parchment py-16 text-espresso sm:py-24" aria-labelledby="academy-format">
        <div className="mx-auto grid max-w-[1600px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <p className="text-xs font-semibold tracking-[0.34em] text-bronze uppercase">
              Learning Format
            </p>
            <h2 id="academy-format" className="mt-5 font-serif text-4xl leading-[1.08] sm:text-5xl">
              Learn by making, <em className="italic text-bronze">then making again.</em>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-espresso/75">
              Course pages outline learning outcomes and a curriculum preview. Practical
              details — duration, schedule, fees and instructor information — are confirmed
              directly with the academy rather than assumed here.
            </p>
            <Link
              href="/academy"
              className="mt-9 inline-flex h-14 items-center justify-center rounded-sm bg-espresso px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:bg-wine"
            >
              About the Academy
            </Link>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-ink">
            <Image
              src={academyIllustration?.src ?? "/photos/academy/Photography Workshop in a Warm Studio-1.webp"}
              alt={academyIllustration?.alt ?? "Academy illustration of a photography workshop"}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              quality={80}
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <WhatsAppCta
        title="Enquire about a course."
        description="Share your current level and goals — the academy team will respond on WhatsApp."
      />
    </main>
  );
}
