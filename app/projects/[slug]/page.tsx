import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  getAdjacentProject,
  getProject,
  getProjectAssets,
  getRendering,
  projects,
} from "@/lib/projects";
import { getAsset } from "@/lib/assets";
import { showHoldAssets } from "@/lib/site";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { Reveal } from "@/components/ui/reveal";
import { ButtonLink } from "@/components/ui/button";
import { PageHero } from "@/components/page-hero";
import { AssetFrame } from "@/components/media/asset-frame";
import { ProjectGallery } from "@/components/gallery/project-gallery";
import { RightsNotice } from "@/components/rights-notice";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.name,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      title: `${project.name} — Infinix Projects`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hero = getAsset(project.heroAsset);
  const galleryAssets = getProjectAssets(project);
  const rendering = getRendering(project);
  const next = getAdjacentProject(project.slug);

  return (
    <>
      <PageHero
        eyebrow={`Address ${project.index} / 03`}
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Portfolio", href: "/projects" },
          { label: project.name },
        ]}
        title={project.name}
        lede={project.summary}
        meta={
          <div className="flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-[0.65rem] uppercase tracking-eyebrow text-ivory-faint">
            <span className="text-champagne">{project.locality}</span>
            <span>{project.city}</span>
            <span>Development preview</span>
          </div>
        }
      />

      <section className="pb-16 md:pb-24">
        <Container>
          <Reveal>
            <AssetFrame
              asset={hero}
              allowHold={showHoldAssets}
              priority
              sizes="(min-width: 1024px) 88vw, 100vw"
              className="aspect-[21/10] w-full"
            />
          </Reveal>
        </Container>
      </section>

      <section className="border-y border-line py-20 md:py-28">
        <Container>
          <div className="grid gap-10 md:grid-cols-12">
            <Reveal className="md:col-span-4">
              <Eyebrow>Overview</Eyebrow>
              <h2 className="mt-6 font-display text-3xl font-light">The address.</h2>
            </Reveal>
            <Reveal delay={0.1} className="md:col-span-8">
              <div className="max-w-2xl space-y-6 text-lede leading-relaxed text-ivory-muted">
                {project.intro.map((paragraph, i) => (
                  <p key={i}>{paragraph}</p>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Particulars</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-display-sm">What is known — and what is not.</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <dl className="mt-12 grid border-t border-line sm:grid-cols-2 lg:grid-cols-3">
              {project.facts.map((fact) => (
                <div key={fact.label} className="border-b border-line py-6 sm:pr-8">
                  <dt className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
                    {fact.label}
                  </dt>
                  <dd
                    className={`mt-3 text-sm leading-relaxed ${
                      fact.value ? "text-ivory" : "text-ivory-faint italic"
                    }`}
                  >
                    {fact.value ?? "Pending confirmation"}
                  </dd>
                  {fact.note ? (
                    <p className="mt-2 text-[0.68rem] text-ivory-faint/80">{fact.note}</p>
                  ) : null}
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      <section className="border-t border-line bg-ink-900/60 py-20 md:py-28">
        <Container>
          <Reveal>
            <Eyebrow>Gallery · {galleryAssets.length.toString().padStart(2, "0")} views</Eyebrow>
            <h2 className="mt-6 max-w-2xl text-display-sm">
              Inside <span className="italic text-champagne">{project.shortName}.</span>
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-ivory-muted">
              Select any image to open the viewer. Use the arrow keys to move between views and
              Escape to close.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="mt-12">
            {galleryAssets.length > 0 ? (
              <ProjectGallery
                assets={galleryAssets}
                allowHold={showHoldAssets}
                projectName={project.name}
              />
            ) : (
              <div className="border border-line p-10 text-center text-sm text-ivory-muted">
                No gallery images are currently available for this address.
              </div>
            )}
          </Reveal>
        </Container>
      </section>

      {rendering ? (
        <section className="py-20 md:py-28">
          <Container>
            <div className="grid gap-10 md:grid-cols-12 md:items-center">
              <Reveal className="md:col-span-7">
                <AssetFrame
                  asset={rendering}
                  allowHold={showHoldAssets}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="aspect-[16/9] w-full"
                />
              </Reveal>
              <Reveal delay={0.1} className="md:col-span-5">
                <Eyebrow>Illustrative material</Eyebrow>
                <h2 className="mt-6 text-display-sm">A drawing, not a photograph.</h2>
                <p className="mt-6 text-sm leading-relaxed text-ivory-muted">
                  The image alongside is an architectural rendering associated with this address.
                  It is illustrative only and is not presented as a photograph of a completed
                  building. Exact project association remains pending confirmation.
                </p>
              </Reveal>
            </div>
          </Container>
        </section>
      ) : null}

      <section className="border-t border-line py-16 md:py-24">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>Source</Eyebrow>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ivory-muted">
                  Location and listing information on this page is drawn from{" "}
                  <span className="text-ivory">{project.source.platform}</span> — {project.source.label}.
                  Where a source has not published a detail, it is marked pending rather than
                  inferred.
                </p>
              </div>
              <a
                href={project.source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 border-b border-champagne/50 pb-1 text-[0.66rem] uppercase tracking-eyebrow text-champagne transition-colors hover:border-champagne"
              >
                View original listing <span aria-hidden>↗</span>
              </a>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20 md:py-28">
        <Container>
          <RightsNotice />
        </Container>
      </section>

      <section className="border-t border-line py-20 md:py-28">
        <Container>
          <Reveal>
            <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
              <div>
                <Eyebrow>Next address · {next.index}</Eyebrow>
                <Link
                  href={`/projects/${next.slug}`}
                  className="group mt-5 inline-block font-display text-4xl font-light transition-colors duration-500 hover:text-champagne md:text-6xl"
                >
                  {next.name} <span aria-hidden className="text-champagne">→</span>
                </Link>
                <p className="mt-3 text-sm text-ivory-faint">
                  {next.locality} · {next.city}
                </p>
              </div>
              <ButtonLink href="/projects" variant="outline">
                All projects
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
