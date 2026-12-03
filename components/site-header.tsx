"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import { site, isSet } from "@/lib/site";
import { projects } from "@/lib/projects";
import { Container } from "@/components/ui/container";

function Wordmark({ onClick }: { onClick?: () => void }) {
  return (
    <Link
      href="/"
      onClick={onClick}
      aria-label={`${site.name} — home`}
      className="group inline-flex flex-col leading-none"
    >
      <span className="text-[0.95rem] font-medium uppercase tracking-[0.42em] text-ivory transition-colors duration-500 group-hover:text-champagne">
        Infinix
      </span>
      <span className="mt-1.5 text-[0.55rem] uppercase tracking-[0.5em] text-ivory-faint">
        Projects
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    triggerRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open, close]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-luxury ${
        scrolled || open
          ? "border-b border-line bg-ink/90 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container>
        <div className="flex h-20 items-center justify-between gap-8 md:h-24">
          <Wordmark />

          <nav aria-label="Primary" className="hidden md:block">
            <ul className="flex items-center gap-10">
              {site.nav.map((item) => {
                const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`relative text-[0.72rem] uppercase tracking-eyebrow transition-colors duration-300 ${
                        active ? "text-champagne" : "text-ivory-muted hover:text-ivory"
                      }`}
                    >
                      {item.label}
                      <span
                        aria-hidden
                        className={`absolute -bottom-2 left-0 h-px bg-champagne transition-all duration-500 ${
                          active ? "w-full" : "w-0"
                        }`}
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              href="/contact"
              className="hidden border border-ivory/25 px-6 py-3 text-[0.66rem] uppercase tracking-eyebrow text-ivory transition-colors duration-500 hover:border-champagne hover:text-champagne sm:inline-flex"
            >
              Enquire
            </Link>
            <button
              ref={triggerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="flex h-11 w-11 flex-col items-center justify-center gap-[6px] border border-line text-ivory md:hidden"
            >
              <span
                aria-hidden
                className={`h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                aria-hidden
                className={`h-px w-5 bg-current transition-transform duration-300 ${
                  open ? "-translate-y-[3.5px] -rotate-45" : ""
                }`}
              />
            </button>
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-x-0 top-20 bottom-0 z-40 overflow-y-auto border-t border-line bg-ink md:hidden"
          >
            <Container className="flex min-h-full flex-col justify-between py-10">
              <div>
                <p className="eyebrow mb-6">Navigate</p>
                <ul className="flex flex-col">
                  <li className="border-b border-line">
                    <Link
                      href="/"
                      onClick={close}
                      className="flex items-baseline justify-between py-5 font-display text-4xl font-light"
                    >
                      Home <span className="text-xs tracking-eyebrow text-ivory-faint">00</span>
                    </Link>
                  </li>
                  {site.nav.map((item, i) => (
                    <li key={item.href} className="border-b border-line">
                      <Link
                        href={item.href}
                        onClick={close}
                        className="flex items-baseline justify-between py-5 font-display text-4xl font-light"
                      >
                        {item.label}
                        <span className="text-xs tracking-eyebrow text-ivory-faint">
                          0{i + 1}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>

                <p className="eyebrow mb-4 mt-10">Projects</p>
                <ul className="flex flex-col gap-3">
                  {projects.map((p) => (
                    <li key={p.slug}>
                      <Link
                        href={`/projects/${p.slug}`}
                        onClick={close}
                        className="flex items-baseline gap-3 text-sm text-ivory-muted hover:text-champagne"
                      >
                        <span className="text-[0.6rem] tracking-eyebrow text-ivory-faint">
                          {p.index}
                        </span>
                        {p.name}
                        <span className="text-ivory-faint">· {p.locality}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-12 border-t border-line pt-6 text-xs text-ivory-faint">
                {isSet(site.contact.email) ? (
                  <a href={`mailto:${site.contact.email}`} className="text-champagne">
                    {site.contact.email}
                  </a>
                ) : (
                  <p>Contact details pending confirmation.</p>
                )}
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  className="mt-4 text-[0.68rem] uppercase tracking-eyebrow text-ivory-muted hover:text-ivory"
                >
                  Close menu
                </button>
              </div>
            </Container>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
