import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { site } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { BengaluruMap } from "@/components/map/bengaluru-map";
import { RightsNotice } from "@/components/rights-notice";

export const metadata: Metadata = {
  title: "About",
  description:
    "How Infinix Projects presents its Bengaluru commercial portfolio — verified facts, marked placeholders and content kept editable.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    index: "01",
    title: "Verified first",
    body: "Location and listing details are taken from published sources and attributed. Where no source exists, nothing is asserted.",
  },
  {
    index: "02",
    title: "Honest imagery",
    body: "Uncleared photographs are withheld. Renderings are labelled as illustrations, never presented as completed buildings.",
  },
  {
    index: "03",
    title: "Editable by design",
    body: "Company, specification and contact content lives in one typed content layer, ready to be completed when the client confirms it.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Infinix Projects"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "About" }]}
        title={
          <>
            A portfolio, <span className="italic text-champagne">thoughtfully held.</span>
          </>
        }
        lede="Infinix Projects is a commercial real-estate portfolio of three addresses in Bengaluru. This site is a development preview: it states what can be verified and marks everything else as pending."
      />

      <section className="border-y border-line py-20 md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <Eyebrow>What we can say today</Eyebrow>
              <h2 className="mt-6 text-display-sm">Three verified addresses.</h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8">
              <ol className="border-t border-line">
                {projects.map((project) => (
                  <li
                    key={project.slug}
                    className="flex flex-col gap-2 border-b border-line py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <div className="flex items-baseline gap-4">
                      <span className="text-[0.6rem] tracking-eyebrow text-champagne">
                        {project.index}
                      </span>
                      <a
                        href={`/projects/${project.slug}`}
                        className="font-display text-2xl font-light transition-colors hover:text-champagne"
                      >
                        {project.name}
                      </a>
                    </div>
                    <p className="text-sm text-ivory-muted">
                      {project.locality} · {project.city}
                    </p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-ivory-faint">
                Each address is documented on its own page, with the original listing cited as the
                source of location information.
              </p>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>How this site is built</Eyebrow>
            <h2 className="mt-6 max-w-3xl text-display-sm">
              Restraint is a <span className="italic text-champagne">design decision.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {principles.map((principle, i) => (
              <Reveal key={principle.index} delay={i * 0.08}>
                <div className="border-t border-line pt-6">
                  <p className="text-[0.62rem] tracking-eyebrow text-champagne">
                    {principle.index}
                  </p>
                  <h3 className="mt-5 font-display text-2xl font-light">{principle.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ivory-muted">{principle.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-900/60 py-20 md:py-28">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-5">
              <Eyebrow>Still to be confirmed</Eyebrow>
              <h2 className="mt-6 text-display-sm">What we are waiting for.</h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ivory-muted">
                The following details are intentionally left open. They will be added only once the
                client has supplied and approved them.
              </p>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-7">
              <dl className="border-t border-line">
                {[
                  { label: "Registered company name", value: site.legalName },
                  { label: "Company history & leadership", value: "" },
                  { label: "Professional accreditations", value: "" },
                  { label: "Floor areas & specifications", value: "" },
                  { label: "Occupancy & availability", value: "" },
                  { label: "Direct phone, email & office address", value: site.contact.email },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="flex flex-col gap-1 border-b border-line py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8"
                  >
                    <dt className="text-sm text-ivory-muted">{item.label}</dt>
                    <dd className="text-sm italic text-ivory-faint">
                      {item.value ? item.value : "Pending confirmation"}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Portfolio map</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-display-sm">
              Spread across <span className="italic text-champagne">Bengaluru.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <BengaluruMap />
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          <RightsNotice />
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <Reveal className="mx-auto max-w-prose text-center">
            <Eyebrow className="justify-center">Next step</Eyebrow>
            <h2 className="mt-6 text-display-sm">Details to complete the picture?</h2>
            <p className="mt-6 text-lede text-ivory-muted">
              Send the confirmed company, specification or rights information through the contact
              page and it can be placed in the content layer.
            </p>
            <div className="mt-9">
              <ButtonLink href="/contact">Get in touch</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
