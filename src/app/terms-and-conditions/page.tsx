import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: "Terms and conditions for the WRITE WITH LIGHT PHOTOGRAPHY website.",
};

export default function TermsAndConditionsPage() {
  return (
    <main id="main-content" className="bg-ink">
      <div className="mx-auto max-w-[800px] px-5 py-24 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">Legal</p>
        <h1 className="mt-4 font-serif text-5xl text-ivory">Terms and Conditions</h1>
        <p className="mt-6 text-sm text-mist">Last updated: November 2026</p>

        <div className="mt-12 space-y-8 text-base leading-relaxed text-mist">
          <section>
            <h2 className="font-serif text-2xl text-ivory">Website content</h2>
            <p className="mt-4">
              The content on this website — including text, photography collections and
              academy course descriptions — is provided for informational purposes by
              WRITE WITH LIGHT PHOTOGRAPHY. Original photographs remain the property of
              the studio.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Enquiries</h2>
            <p className="mt-4">
              Enquiries submitted through the contact form or sent via WhatsApp are
              handled directly between the visitor and the business. This website does
              not process, store or mediate payments or admissions.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">No warranty</h2>
            <p className="mt-4">
              Course schedules, fees, durations and instructor details are proposed or
              pending confirmation and do not constitute a contract. Any agreement is
              made directly with the business.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Limitation of liability</h2>
            <p className="mt-4">
              The website is provided on an "as is" basis. WRITE WITH LIGHT PHOTOGRAPHY
              is not liable for indirect or consequential losses arising from use of the
              website.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
