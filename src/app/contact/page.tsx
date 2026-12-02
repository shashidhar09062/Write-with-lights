import type { Metadata } from "next";
import PageHero from "@/components/page-hero";
import EnquiryForm from "@/components/enquiry-form";
import SectionHeading from "@/components/section-heading";
import { SITE, buildWhatsAppUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact WRITE WITH LIGHT PHOTOGRAPHY in Vijayapura, Karnataka — wedding, portrait, fashion and academy enquiries via WhatsApp.`,
};

export default function Contact() {
  return (
    <main id="main-content">
      <PageHero
        eyebrow="Contact"
        title="Begin the conversation."
        lede="Tell us about your wedding, portrait session, fashion story or academy interest — the form prepares a WhatsApp message you can review and send."
      />

      <section className="bg-ink-2 py-16 sm:py-24" aria-labelledby="contact-form-heading">
        <div className="mx-auto grid max-w-[1300px] gap-14 px-5 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Enquiry"
              title="Tell us what you're planning."
              lede="Share the essentials and the form will prepare a WhatsApp message with your details — nothing is sent until you review it."
            />

            <dl className="mt-12 space-y-10">
              <div>
                <dt className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
                  WhatsApp
                </dt>
                <dd className="mt-3">
                  <a
                    href={buildWhatsAppUrl(
                      "Hi! I'm reaching out to WRITE WITH LIGHT PHOTOGRAPHY.\n\nI'd like to know more about your services.",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-2xl text-ivory transition-colors hover:text-gold-2"
                  >
                    {SITE.whatsappDisplay}
                  </a>
                  <p className="mt-2 max-w-sm text-sm leading-relaxed text-mist">
                    Fastest for quick questions about dates, coverage and academy courses.
                  </p>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
                  Instagram
                </dt>
                <dd className="mt-3">
                  <a
                    href={SITE.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-serif text-2xl text-ivory transition-colors hover:text-gold-2"
                  >
                    {SITE.instagramHandle}
                  </a>
                </dd>
              </div>

              <div>
                <dt className="text-xs font-semibold tracking-[0.28em] text-gold uppercase">
                  Studio
                </dt>
                <dd className="mt-3 text-base text-ivory">{SITE.location}</dd>
                <dd className="mt-2 max-w-sm text-sm leading-relaxed text-mist">
                  Studio sessions and on-location shoots are planned directly with clients.
                </dd>
              </div>
            </dl>
          </div>

          <div id="contact-form-heading">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
}
