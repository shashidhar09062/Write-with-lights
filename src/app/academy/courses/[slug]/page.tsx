import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCourseBySlug, getCourseImage, courses } from "@/data/courses";
import WhatsAppCta from "@/components/whatsapp-cta";

interface CoursePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return courses.map((course) => ({ slug: course.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const course = getCourseBySlug(slug);
  if (!course) return { title: "Course Not Found" };
  return {
    title: course.title,
    description: course.tagline,
  };
}

export default async function CourseDetailPage({ params }: CoursePageProps) {
  const { slug } = await params;
  const course = getCourseBySlug(slug);

  if (!course) {
    notFound();
  }

  return (
    <main id="main-content">
      <section className="relative overflow-hidden bg-ink pt-32 pb-16 sm:pt-40 sm:pb-20">
        <div aria-hidden="true" className="absolute inset-0 bg-ink-3/70" />
        <div className="relative mx-auto max-w-[1100px] px-5 sm:px-8">
          <p className="text-xs font-semibold tracking-[0.34em] text-gold uppercase">
            Academy
          </p>
          <div className="mt-5 h-px w-16 bg-gold" aria-hidden="true" />
          <h1 className="mt-5 font-serif text-5xl leading-[1.05] text-ivory sm:text-6xl lg:text-7xl">
            {course.title}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-mist sm:text-lg">
            {course.tagline}
          </p>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-24" aria-labelledby="course-intro">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
            <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-ink-3">
              <Image
                src={getCourseImage(course.slug)}
                alt={`Academy illustration for ${course.title}`}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                quality={80}
                className="object-cover"
              />
            </div>
            <div className="flex flex-col justify-center">
              <h2 className="font-serif text-3xl text-ivory sm:text-4xl">Introduction</h2>
              <p className="mt-5 text-base leading-relaxed text-mist">{course.description}</p>
              <h2 className="mt-10 font-serif text-3xl text-ivory sm:text-4xl">Who Should Join</h2>
              <ul className="mt-5 flex flex-col gap-3">
                {course.whoShouldJoin.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-relaxed text-mist">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink-2 py-16 sm:py-24" aria-labelledby="course-outcomes">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">Learning Outcomes</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {course.outcomes.map((outcome) => (
              <li key={outcome} className="rounded-sm border border-ink-3 bg-ink-2 p-6">
                <p className="font-serif text-xl text-ivory">{outcome}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-24" aria-labelledby="course-curriculum">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">Curriculum</h2>
          <div className="mt-8 divide-y divide-ink-3 rounded-sm border border-ink-3">
            {course.modules.map((module) => (
              <details key={module.title} className="group p-6 sm:p-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-ivory [&::-webkit-details-marker]:hidden">
                  {module.title}
                  <span className="text-gold-2" aria-hidden="true">+</span>
                </summary>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {module.topics.map((topic) => (
                    <li key={topic} className="rounded-full border border-ink-3 px-4 py-2 text-xs text-ivory">
                      {topic}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink-2 py-16 sm:py-24" aria-labelledby="course-practical">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">Practical Activities</h2>
          <ul className="mt-8 flex flex-col gap-4">
            {course.activities.map((activity) => (
              <li key={activity} className="flex gap-3 text-mist">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden="true" />
                <span className="text-sm leading-relaxed">{activity}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-sm border border-ink-3 bg-ink-2 p-6">
              <h3 className="font-serif text-xl text-ivory">Learning Mode</h3>
              <p className="mt-3 text-sm text-mist">{course.learningMode}</p>
            </div>
            <div className="rounded-sm border border-ink-3 bg-ink-2 p-6">
              <h3 className="font-serif text-xl text-ivory">Duration</h3>
              <p className="mt-3 text-sm text-mist">{course.duration}</p>
            </div>
            <div className="rounded-sm border border-ink-3 bg-ink-2 p-6">
              <h3 className="font-serif text-xl text-ivory">Fees</h3>
              <p className="mt-3 text-sm text-mist">{course.fees}</p>
            </div>
            <div className="rounded-sm border border-ink-3 bg-ink-2 p-6">
              <h3 className="font-serif text-xl text-ivory">Next Step</h3>
              <p className="mt-3 text-sm text-mist">
                Enquire on WhatsApp for academy course details.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ink py-16 sm:py-24" aria-labelledby="course-faq">
        <div className="mx-auto max-w-[1100px] px-5 sm:px-8">
          <h2 className="font-serif text-3xl text-ivory sm:text-4xl">FAQs</h2>
          <div className="mt-8 divide-y divide-ink-3 rounded-sm border border-ink-3">
            {course.faqs.map((faq) => (
              <details key={faq.question} className="group p-6 sm:p-8">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 font-serif text-xl text-ivory [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span className="text-gold-2" aria-hidden="true">+</span>
                </summary>
                <p className="mt-4 text-sm leading-relaxed text-mist">{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
            >
              Admission Enquiry
            </Link>
          </div>
        </div>
      </section>

      <WhatsAppCta
        title={`Interested in ${course.title}?`}
        description="Admissions are handled directly on WhatsApp — send your enquiry and the academy team will respond."
      />
    </main>
  );
}
