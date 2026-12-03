"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { projects } from "@/lib/projects";

/**
 * Schematic, non-geographic map. Relative east-south-east positions only;
 * the single verified coordinate (Palladium) is shown as a note, never plotted
 * as a precise pin.
 */
export function BengaluruMap({ activeSlug }: { activeSlug?: string }) {
  const initial = activeSlug ?? projects[0].slug;
  const [active, setActive] = useState(initial);
  const project = projects.find((p) => p.slug === active) ?? projects[0];
  const reduce = useReducedMotion();

  return (
    <div className="grid gap-8 border border-line bg-ink-800/40 p-5 md:grid-cols-12 md:p-8">
      <div className="relative md:col-span-8">
        <svg
          viewBox="0 0 100 72"
          className="h-full w-full"
          role="img"
          aria-label="Schematic map of Bengaluru showing the relative positions of the three Infinix projects"
        >
          <defs>
            <linearGradient id="mapGlow" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#d8c19a" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#d8c19a" stopOpacity="0.01" />
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="100" height="72" fill="url(#mapGlow)" />
          {Array.from({ length: 9 }).map((_, i) => (
            <line
              key={`v${i}`}
              x1={i * 12.5}
              y1="0"
              x2={i * 12.5}
              y2="72"
              stroke="#f3eee4"
              strokeOpacity="0.045"
            />
          ))}
          {Array.from({ length: 7 }).map((_, i) => (
            <line
              key={`h${i}`}
              x1="0"
              y1={i * 12}
              x2="100"
              y2={i * 12}
              stroke="#f3eee4"
              strokeOpacity="0.045"
            />
          ))}
          {/* schematic ring road */}
          <ellipse cx="55" cy="42" rx="34" ry="24" fill="none" stroke="#d8c19a" strokeOpacity="0.16" strokeDasharray="1.5 2" />
          <ellipse cx="55" cy="42" rx="22" ry="15" fill="none" stroke="#d8c19a" strokeOpacity="0.1" strokeDasharray="1 2" />
          <text x="4" y="68" fill="#9b9488" fontSize="1.9" letterSpacing="0.25">
            SCHEMATIC — NOT TO SCALE
          </text>
          <text x="55" y="44" fill="#f3eee4" fillOpacity="0.28" fontSize="2.2" textAnchor="middle">
            BENGALURU
          </text>

          {projects.map((p) => {
            const isActive = p.slug === project.slug;
            return (
              <g
                key={p.slug}
                transform={`translate(${p.map.x} ${p.map.y})`}
                opacity={isActive ? 1 : 0.7}
              >
                {isActive ? (
                  <motion.circle
                    r="4.5"
                    fill="none"
                    stroke="#d8c19a"
                    strokeOpacity="0.5"
                    initial={reduce ? false : { opacity: 0.2, scale: 0.8 }}
                    animate={reduce ? undefined : { opacity: [0.15, 0.5, 0.15], scale: [0.9, 1.15, 0.9] }}
                    transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                  />
                ) : null}
                <circle r="1.4" fill={isActive ? "#d8c19a" : "#f3eee4"} fillOpacity={isActive ? 1 : 0.55} />
              </g>
            );
          })}
        </svg>

        {projects.map((p) => (
          <button
            key={p.slug}
            type="button"
            onMouseEnter={() => setActive(p.slug)}
            onFocus={() => setActive(p.slug)}
            onClick={() => setActive(p.slug)}
            aria-pressed={p.slug === project.slug}
            aria-label={`${p.name}, ${p.locality}`}
            className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full p-3"
            style={{ left: `${p.map.x}%`, top: `${(p.map.y / 72) * 100}%` }}
          >
            <span className="sr-only">{p.name}</span>
            <span
              aria-hidden
              className={`block h-2 w-2 rounded-full transition-all duration-300 ${
                p.slug === project.slug
                  ? "scale-150 bg-champagne ring-4 ring-champagne/20"
                  : "bg-ivory/60 hover:bg-ivory"
              }`}
            />
          </button>
        ))}
      </div>

      <div className="md:col-span-4">
        <p className="text-[0.6rem] uppercase tracking-eyebrow text-champagne">Selected address</p>
        <div aria-live="polite" className="mt-3">
          <h3 className="font-display text-3xl font-light">{project.name}</h3>
          <p className="mt-1 text-sm text-ivory-muted">
            {project.locality} · {project.city}
          </p>
          <p className="mt-5 text-sm leading-relaxed text-ivory-faint">{project.summary}</p>
        </div>

        <dl className="mt-6 space-y-2 border-t border-line pt-4 text-xs">
          <div className="flex justify-between gap-4">
            <dt className="text-ivory-faint">Listed on</dt>
            <dd className="text-ivory-muted">{project.source.platform}</dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-ivory-faint">Position</dt>
            <dd className="text-ivory-muted">Schematic</dd>
          </div>
          {project.coordinates ? (
            <div className="flex justify-between gap-4">
              <dt className="text-ivory-faint">Coordinates</dt>
              <dd className="text-right text-ivory-muted">
                {project.coordinates.lat.toFixed(4)}, {project.coordinates.lng.toFixed(4)}
                <span className="block text-[0.6rem] text-ivory-faint">per official listing</span>
              </dd>
            </div>
          ) : null}
        </dl>

        <Link
          href={`/projects/${project.slug}`}
          className="mt-6 inline-flex items-center gap-2 border-b border-champagne/50 pb-1 text-[0.66rem] uppercase tracking-eyebrow text-champagne hover:border-champagne"
        >
          View project <span aria-hidden>→</span>
        </Link>
      </div>
    </div>
  );
}
