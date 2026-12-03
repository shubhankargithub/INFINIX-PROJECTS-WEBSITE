import Link from "next/link";
import { site, isSet } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative z-[2] border-t border-line bg-ink-900">
      <Container className="py-16 md:py-24">
        <div className="grid gap-14 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-light tracking-tight">
              Infinix <span className="italic text-champagne">Projects</span>
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-muted">
              Three commercial addresses across Bengaluru, presented with restraint and clarity.
            </p>
            <p className="mt-8 max-w-sm text-xs leading-relaxed text-ivory-faint">
              Development preview. Project imagery is held for property-identity and rights clearance
              and is not cleared for public publication.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <Eyebrow className="mb-5">Explore</Eyebrow>
            <ul className="flex flex-col gap-3 text-sm">
              <li>
                <Link href="/" className="text-ivory-muted hover:text-champagne">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-ivory-muted hover:text-champagne">
                  Portfolio
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-ivory-muted hover:text-champagne">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-ivory-muted hover:text-champagne">
                  Contact
                </Link>
              </li>
            </ul>
          </nav>

          <div className="md:col-span-2">
            <Eyebrow className="mb-5">Projects</Eyebrow>
            <ul className="flex flex-col gap-3 text-sm">
              {projects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    className="text-ivory-muted hover:text-champagne"
                  >
                    {p.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <Eyebrow className="mb-5">Enquiries</Eyebrow>
            <address className="flex flex-col gap-3 text-sm not-italic text-ivory-muted">
              {isSet(site.contact.email) ? (
                <a href={`mailto:${site.contact.email}`} className="hover:text-champagne">
                  {site.contact.email}
                </a>
              ) : (
                <span className="text-ivory-faint">Email pending</span>
              )}
              {isSet(site.contact.phone) ? (
                <a href={`tel:${site.contact.phone}`} className="hover:text-champagne">
                  {site.contact.phone}
                </a>
              ) : (
                <span className="text-ivory-faint">Phone pending</span>
              )}
              <Link href="/contact" className="mt-1 text-champagne hover:text-champagne-bright">
                Send an enquiry
              </Link>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-line pt-6 text-[0.68rem] uppercase tracking-eyebrow text-ivory-faint md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {site.legalName || site.name}
          </p>
          <p>Bengaluru · Karnataka · India</p>
        </div>
      </Container>
    </footer>
  );
}
