import Link from "next/link";
import { type ReactNode } from "react";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";

export function PageHero({
  eyebrow,
  title,
  lede,
  meta,
  breadcrumb,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  meta?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-48">
      <Container>
        {breadcrumb?.length ? (
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
              {breadcrumb.map((crumb, i) => (
                <li key={`${crumb.label}-${i}`} className="flex items-center gap-2">
                  {crumb.href ? (
                    <Link href={crumb.href} className="hover:text-champagne">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span aria-current="page" className="text-ivory-muted">
                      {crumb.label}
                    </span>
                  )}
                  {i < breadcrumb.length - 1 ? (
                    <span aria-hidden className="text-ivory-faint/50">
                      /
                    </span>
                  ) : null}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}

        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-5xl text-display text-shadow-lux">{title}</h1>
        {lede ? <div className="mt-8 max-w-2xl text-lede text-ivory-muted">{lede}</div> : null}
        {meta ? <div className="mt-10">{meta}</div> : null}
        {children}
      </Container>
    </section>
  );
}
