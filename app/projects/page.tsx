import type { Metadata } from "next";
import { projects } from "@/lib/projects";
import { showHoldAssets } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { PageHero } from "@/components/page-hero";
import { ProjectCard } from "@/components/project-card";
import { BengaluruMap } from "@/components/map/bengaluru-map";
import { RightsNotice } from "@/components/rights-notice";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Three commercial addresses in Bengaluru — Infinix Square, Infinix Pearl and Infinix Palladium.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio · 01 — 03"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Portfolio" }]}
        title={
          <>
            A considered <span className="italic text-champagne">portfolio.</span>
          </>
        }
        lede="Three addresses across Bengaluru's established commercial corridors. Each is presented with verified location information and an honest account of what is still to be confirmed."
        meta={
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-[0.65rem] uppercase tracking-eyebrow text-ivory-faint">
            <span>03 addresses</span>
            <span>Bengaluru, Karnataka</span>
            <span>Development preview</span>
          </div>
        }
      />

      <section className="pb-8 pt-4">
        <Container>
          <Reveal>
            <nav aria-label="Project index" className="border-y border-line py-5">
              <ol className="flex flex-col gap-3 md:flex-row md:flex-wrap md:gap-10">
                {projects.map((project) => (
                  <li
                    key={project.slug}
                    className="flex items-baseline gap-3 text-sm text-ivory-muted"
                  >
                    <span className="text-[0.6rem] tracking-eyebrow text-champagne">
                      {project.index}
                    </span>
                    <a href={`#${project.slug}`} className="hover:text-champagne">
                      {project.name}
                    </a>
                    <span className="text-ivory-faint">· {project.locality}</span>
                  </li>
                ))}
              </ol>
            </nav>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 md:py-24">
        <Container>
          {projects.length > 0 ? (
            <div className="flex flex-col gap-20 md:gap-28">
              {projects.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.05}>
                  <div id={project.slug} className="scroll-mt-28">
                    <ProjectCard
                      project={project}
                      allowHold={showHoldAssets}
                      priority={i === 0}
                      aspect="aspect-[16/11]"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          ) : (
            <Reveal>
              <div className="flex min-h-[22rem] flex-col items-center justify-center border border-line p-10 text-center">
                <Eyebrow>Portfolio</Eyebrow>
                <h2 className="mt-5 font-display text-3xl font-light">Nothing published yet.</h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-muted">
                  Projects will appear here once their identity and imagery have been cleared.
                </p>
              </div>
            </Reveal>
          )}
        </Container>
      </section>

      <section className="border-t border-line bg-ink-900/60 py-24 md:py-32">
        <Container>
          <Reveal>
            <Eyebrow>Location</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-display-sm">
              A portfolio mapped across <span className="italic text-champagne">Bengaluru.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            <BengaluruMap />
          </Reveal>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <RightsNotice />
        </Container>
      </section>
    </>
  );
}
