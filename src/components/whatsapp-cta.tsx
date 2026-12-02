import { buildWhatsAppUrl } from "@/lib/site";
import { SITE } from "@/lib/site";

export default function WhatsAppCta({
  title = "Have a story to light?",
  description = "Tell us about your wedding, portrait session or academy interest — we will respond on WhatsApp.",
}: {
  title?: string;
  description?: string;
}) {
  const message = `Hi! I'm reaching out to WRITE WITH LIGHT PHOTOGRAPHY.\n\nI'd like to know more about your services.\n\nName:\nPhone:\nDetails:`;

  return (
    <section className="bg-wine">
      <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 sm:py-28">
        <div className="h-px w-16 bg-gold-2" aria-hidden="true" />
        <div className="mt-8 grid items-end gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold tracking-[0.32em] text-gold-2 uppercase">
              Enquiry
            </p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl leading-[1.08] text-ivory sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-ivory/80 sm:text-lg">
              {description}
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
            <a
              href={buildWhatsAppUrl(message)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-sm bg-gold px-8 text-xs font-semibold tracking-[0.2em] text-ink uppercase transition-colors hover:bg-gold-2"
            >
              Chat on WhatsApp
            </a>
            <a
              href={SITE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-14 items-center justify-center rounded-sm border border-ivory/30 px-8 text-xs font-semibold tracking-[0.2em] text-ivory uppercase transition-colors hover:border-gold-2 hover:text-gold-2"
            >
              Follow on Instagram
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
