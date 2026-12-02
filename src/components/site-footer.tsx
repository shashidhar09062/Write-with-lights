import Link from "next/link";
import { SITE } from "@/lib/site";
import { services } from "@/data/business";
import { NAV_LINKS } from "@/lib/site";

export default function SiteFooter() {
  const year = 2026;

  return (
    <footer className="mt-24 bg-ink-2 text-mist">
      <div className="mx-auto max-w-[1600px] px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-serif text-2xl text-ivory">Write With Light</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed">
              {SITE.tagline}
            </p>
            <p className="mt-4 text-xs tracking-[0.28em] text-mist uppercase">
              {SITE.locationShort}
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-xs font-semibold tracking-[0.28em] text-ivory uppercase">
              Explore
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm transition-colors hover:text-gold-2">
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/contact" className="text-sm text-gold-2 transition-colors hover:text-gold-2">
                  Enquire Now
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.28em] text-ivory uppercase">
              Services
            </h2>
            <ul className="mt-5 flex flex-col gap-3">
              {services.map((service) => (
                <li key={service.id}>
                  <Link href={service.studioRoute} className="text-sm transition-colors hover:text-gold-2">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.28em] text-ivory uppercase">
              Contact
            </h2>
            <address className="mt-5 not-italic text-sm leading-relaxed">
              <p>{SITE.locationShort}</p>
              <p>India</p>
              <p>
                <a href={`tel:${SITE.whatsappTel}`} className="transition-colors hover:text-gold-2">
                  {SITE.whatsappDisplay}
                </a>
              </p>
              <p>
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-gold-2"
                >
                  {SITE.instagramHandle}
                </a>
              </p>
            </address>
          </div>
        </div>
      </div>

      <div className="border-t border-ink-3">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-3 px-5 py-6 text-xs sm:flex-row sm:items-center sm:px-8">
          <p>
            © {year} {SITE.name}. All photographs are original work by Girish Payani.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy-policy" className="transition-colors hover:text-gold-2">
              Privacy Policy
            </Link>
            <Link href="/terms-and-conditions" className="transition-colors hover:text-gold-2">
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
