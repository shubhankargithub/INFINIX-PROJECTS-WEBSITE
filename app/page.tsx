import Link from "next/link";
import { getAsset } from "@/lib/assets";
import { projects } from "@/lib/projects";
import { showHoldAssets } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { AssetFrame } from "@/components/media/asset-frame";
import { ProjectCard } from "@/components/project-card";
import { BengaluruMap } from "@/components/map/bengaluru-map";
import { RightsNotice } from "@/components/rights-notice";

export default function HomePage() {
  const heroAsset = getAsset("pe-01");

  return (
    <>
      <section className="relative overflow-hidden pb-20 pt-32 md:pb-28 md:pt-44">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <Eyebrow>Commercial addresses · Bengaluru</Eyebrow>
                <h1 className="mt-7 text-display">
                  Three addresses.
                  <br />
                  <span className="italic text-champagne">One standard.</span>
                </h1>
              </Reveal>
              <Reveal delay={0.08}>
                <p className="mt-8 max-w-xl text-lede text-ivory-muted">
                  Infinix Projects brings together three commercial addresses across Bengaluru —
                  presented with the same care given to the buildings themselves.
                </p>
              </Reveal>
              <Reveal delay={0.14}>
                <div className="mt-10 flex flex-wrap gap-4">
                  <ButtonLink href="/projects">
                    View the portfolio <span aria-hidden>→</span>
                  </ButtonLink>
                  <ButtonLink href="/contact" variant="outline">
                    Make an enquiry
                  </ButtonLink>
                </div>
              </Reveal>
              <Reveal delay={0.2}>
                <dl className="mt-14 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6">
                  <div>
                    <dt className="text-[0.6rem] uppercase tracking-eyebrow text-ivory-faint">
                      Addresses
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-light">03</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6rem] uppercase tracking-eyebrow text-ivory-faint">
                      Districts
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-light">03</dd>
                  </div>
                  <div>
                    <dt className="text-[0.6rem] uppercase tracking-eyebrow text-ivory-faint">
                      Based in
                    </dt>
                    <dd className="mt-2 font-display text-3xl font-light">IN</dd>
                  </div>
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={0.1} className="relative">
                <AssetFrame
                  asset={heroAsset}
                  allowHold={showHoldAssets}
                  priority
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="aspect-[4/5] w-full"
                />
                <div className="absolute -bottom-8 -left-8 hidden border border-line bg-ink-900/95 px-6 py-5 backdrop-blur md:block">
                  <p className="text-[0.6rem] uppercase tracking-eyebrow text-champagne">
                    Portfolio image
                  </p>
                  <p className="mt-2 font-display text-xl">Infinix Pearl</p>
                  <p className="mt-1 text-xs text-ivory-faint">Koramangala · Bengaluru</p>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-line py-8">
        <Container>
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-6 text-[0.65rem] uppercase tracking-eyebrow text-ivory-faint">
              <span>Portfolio index</span>
              <ul className="flex flex-wrap gap-x-8 gap-y-2">
                {projects.map((project) => (
                  <li key={project.slug}>
                    <Link
                      href={`/projects/${project.slug}`}
                      className="transition-colors duration-300 hover:text-champagne"
                    >
                      {project.index} — {project.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-24 md:py-36">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="The portfolio"
              title={
                <>
                  Places with a{" "}
                  <span className="italic text-champagne">sense of address.</span>
                </>
              }
              lede="Three distinct locations, each with its own character — and the same standard of presentation."
              action={
                <ButtonLink href="/projects" variant="text">
                  All projects <span aria-hidden>→</span>
                </ButtonLink>
              }
            />
          </Reveal>

          {projects.length > 0 ? (
            <div className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.08}>
                  <ProjectCard project={project} allowHold={showHoldAssets} />
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="mt-14 border border-line p-8 text-ivory-muted">
                No projects are currently published. Please check back later.
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-ink-900/60 py-24 md:py-32">
        <Container>
          <Reveal>
            <SectionHeading
              eyebrow="Location"
              title={
                <>
                  Three neighbourhoods,{" "}
                  <span className="italic text-champagne">one city.</span>
                </>
              }
              lede="From HAL Industrial Estate in the east to Koramangala in the south and Whitefield beyond — a portfolio spread across Bengaluru's commercial corridors."
            />
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <BengaluruMap />
          </Reveal>
        </Container>
      </section>

      <section className="py-24 md:py-32">
        <Container>
          <div className="grid gap-12 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <Eyebrow>Our approach</Eyebrow>
              <h2 className="mt-6 text-display-sm">Clarity over claim.</h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8">
              <div className="space-y-6 text-lede text-ivory-muted">
                <p>
                  Every fact on this site is either verified against a published source or marked
                  as pending confirmation. Nothing is filled in for the sake of completeness.
                </p>
                <p>
                  Project imagery is held until property identity and commercial usage rights are
                  confirmed. Where no cleared photograph exists, an illustrative architectural
                  placeholder is shown and labelled as such.
                </p>
              </div>
              <ButtonLink href="/about" variant="text" className="mt-8">
                About Infinix Projects <span aria-hidden>→</span>
              </ButtonLink>
            </Reveal>
          </div>

          <RightsNotice className="mt-20" />
        </Container>
      </section>

      <section className="border-t border-line py-24 md:py-32">
        <Container>
          <Reveal className="mx-auto max-w-prose text-center">
            <Eyebrow className="justify-center">Enquiries</Eyebrow>
            <h2 className="mt-6 text-display-sm">
              Let&apos;s talk about{" "}
              <span className="italic text-champagne">what&apos;s next.</span>
            </h2>
            <p className="mt-6 text-lede text-ivory-muted">
              For leasing, partnerships or press, the conversation starts here.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-4">
              <ButtonLink href="/contact">Contact the team</ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
