import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for WRITE WITH LIGHT PHOTOGRAPHY — how enquiry information is handled.",
};

export default function PrivacyPolicyPage() {
  return (
    <main id="main-content" className="bg-ink">
      <div className="mx-auto max-w-[800px] px-5 py-24 sm:px-8">
        <p className="text-xs font-semibold tracking-[0.32em] text-gold uppercase">Legal</p>
        <h1 className="mt-4 font-serif text-5xl text-ivory">Privacy Policy</h1>
        <p className="mt-6 text-sm text-mist">Last updated: November 2026</p>

        <div className="mt-12 space-y-8 text-base leading-relaxed text-mist">
          <section>
            <h2 className="font-serif text-2xl text-ivory">Information we collect</h2>
            <p className="mt-4">
              WRITE WITH LIGHT PHOTOGRAPHY collects only the information needed to
              respond to photography and academy enquiries: your name, contact
              number, enquiry type and any event or course details you choose to share.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">How enquiries are handled</h2>
            <p className="mt-4">
              Enquiries submitted through this website are prepared as WhatsApp chat
              messages and shared with the business through its official WhatsApp channel.
              This website does not run a customer database, does not require account
              sign-in, and does not store submitted enquiry content on its own servers.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Usage of information</h2>
            <p className="mt-4">
              Information shared for an enquiry is used solely to respond to your
              enquiry. We do not use enquiry data for automated decision-making or
              profiling.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Cookies and tracking</h2>
            <p className="mt-4">
              This website uses no advertising or behavioural tracking cookies. Standard
              technical storage may be used for basic site functionality.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Third-party services</h2>
            <p className="mt-4">
              WhatsApp and Instagram are external platforms used for communication and
              social sharing. Their own privacy practices apply when you interact with
              those services.
            </p>
          </section>

          <section>
            <h2 className="font-serif text-2xl text-ivory">Contact</h2>
            <p className="mt-4">
              For any privacy-related question, contact WRITE WITH LIGHT PHOTOGRAPHY at{" "}
              <a href="tel:+918208716150" className="text-gold-2">
                +91 82087 16150
              </a>{" "}
              or through the official Instagram account.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
