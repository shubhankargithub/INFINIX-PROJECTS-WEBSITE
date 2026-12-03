import type { Metadata } from "next";
import { site, isSet, enquiryConfigured } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/page-hero";
import { EnquiryForm } from "@/components/forms/enquiry-form";

// Enquiry delivery is runtime configuration (ENQUIRY_WEBHOOK_URL / RESEND_API_KEY),
// so this page must not bake the enabled/disabled state at build time.
export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Contact",
  description: "Enquiries about the Infinix Projects commercial portfolio in Bengaluru.",
  alternates: { canonical: "/contact" },
};

const steps = [
  {
    index: "01",
    title: "Tell us what you need",
    body: "Choose an address, or leave it open, and describe the space or information you are looking for.",
  },
  {
    index: "02",
    title: "We route your enquiry",
    body: "When a delivery service is configured, the message is sent to the project team. Nothing is silently stored or discarded.",
  },
  {
    index: "03",
    title: "A reply follows",
    body: "The team responds directly to the email address you provide. No automated confirmation is simulated.",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        title={
          <>
            Begin a <span className="italic text-champagne">conversation.</span>
          </>
        }
        lede="For leasing, partnerships, press or rights clearance — send an enquiry below. Direct contact channels are added here once the client confirms them."
      />

      <section className="pb-20 md:pb-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <Eyebrow>Direct channels</Eyebrow>
              <address className="mt-8 flex flex-col gap-7 not-italic">
                <div className="border-b border-line pb-5">
                  <p className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
                    Email
                  </p>
                  {isSet(site.contact.email) ? (
                    <a
                      href={`mailto:${site.contact.email}`}
                      className="mt-3 inline-block text-sm text-ivory hover:text-champagne"
                    >
                      {site.contact.email}
                    </a>
                  ) : (
                    <p className="mt-3 text-sm italic text-ivory-faint">Pending confirmation</p>
                  )}
                </div>
                <div className="border-b border-line pb-5">
                  <p className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
                    Telephone
                  </p>
                  {isSet(site.contact.phone) ? (
                    <a
                      href={`tel:${site.contact.phone}`}
                      className="mt-3 inline-block text-sm text-ivory hover:text-champagne"
                    >
                      {site.contact.phone}
                    </a>
                  ) : (
                    <p className="mt-3 text-sm italic text-ivory-faint">Pending confirmation</p>
                  )}
                </div>
                <div className="border-b border-line pb-5">
                  <p className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
                    Office
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                    {isSet(site.contact.address) ? site.contact.address : "Pending confirmation"}
                  </p>
                </div>
                <div className="border-b border-line pb-5">
                  <p className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
                    Hours
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                    {isSet(site.contact.hours) ? site.contact.hours : "Pending confirmation"}
                  </p>
                </div>
              </address>

              <div className="mt-10 border border-line bg-ink-800/40 p-6">
                <p className="text-[0.6rem] uppercase tracking-eyebrow text-champagne">
                  Enquiry delivery
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ivory-muted">
                  {enquiryConfigured
                    ? "This environment is configured to deliver enquiries to the project team."
                    : "No delivery service is configured in this environment. The form is disabled and will not pretend to send a message."}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="border border-line bg-ink-800/30 p-6 md:p-10">
                <Eyebrow>Enquiry form</Eyebrow>
                <h2 className="mt-5 font-display text-3xl font-light md:text-4xl">
                  How can we help?
                </h2>
                <div className="mt-9">
                  <EnquiryForm enabled={enquiryConfigured} />
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-900/60 py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>What to expect</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-display-sm">A clear, short process.</h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.index} delay={i * 0.08}>
                <div className="border-t border-line pt-6">
                  <p className="text-[0.62rem] tracking-eyebrow text-champagne">{step.index}</p>
                  <h3 className="mt-5 font-display text-2xl font-light">{step.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory-muted">{step.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
