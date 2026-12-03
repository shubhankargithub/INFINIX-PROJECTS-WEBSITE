"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { type ProjectAsset } from "@/lib/assets";
import { AssetFrame, HoldBadge, RenderingBadge } from "@/components/media/asset-frame";

export function ProjectGallery({
  assets,
  allowHold,
  projectName,
}: {
  assets: ProjectAsset[];
  allowHold: boolean;
  projectName: string;
}) {
  const [index, setIndex] = useState<number | null>(null);
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLButtonElement | null>(null);

  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus();
  }, []);

  const step = useCallback(
    (dir: number) => {
      setIndex((current) => {
        if (current === null) return current;
        return (current + dir + assets.length) % assets.length;
      });
    },
    [assets.length]
  );

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [index, close, step]);

  const active = index !== null ? assets[index] : null;

  return (
    <>
      <div className={assets.length === 1 ? "grid" : "grid gap-4 md:grid-cols-2 md:gap-5"}>
        {assets.map((asset, i) => {
          const featured = assets.length > 1 && i === 0;
          return (
            <button
              key={asset.id}
              ref={i === 0 ? openerRef : undefined}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Open image ${i + 1} of ${assets.length}: ${asset.alt}`}
              className={`group relative block w-full overflow-hidden text-left ${
                featured ? "md:col-span-2" : ""
              }`}
            >
              <AssetFrame
                asset={asset}
                allowHold={allowHold}
                sizes={featured ? "(min-width: 1024px) 88vw, 100vw" : "(min-width: 768px) 45vw, 100vw"}
                className={featured ? "aspect-[21/10]" : "aspect-[4/3]"}
              />
              <span className="pointer-events-none absolute inset-0 border border-transparent transition-colors duration-500 group-hover:border-champagne/30" />
              <span className="pointer-events-none absolute bottom-4 right-4 border border-line bg-ink/70 px-3 py-1.5 text-[0.55rem] uppercase tracking-eyebrow text-ivory backdrop-blur-sm">
                View
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence>
        {active ? (
          <motion.div
            className="fixed inset-0 z-[90] flex flex-col bg-ink/97 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`${projectName} image viewer`}
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28 }}
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4 md:px-8">
              <div className="flex flex-wrap items-center gap-3">
                <span className="text-[0.6rem] uppercase tracking-eyebrow text-ivory-faint">
                  {index! + 1} / {assets.length}
                </span>
                <HoldBadge />
                {active.isRendering ? <RenderingBadge /> : null}
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                className="border border-line px-4 py-2 text-[0.6rem] uppercase tracking-eyebrow text-ivory transition-colors hover:border-champagne hover:text-champagne"
              >
                Close
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center p-4 md:p-10">
              <div className="relative h-full w-full max-w-6xl">
                <AssetFrame
                  asset={active}
                  allowHold={allowHold}
                  showBadges={false}
                  sizes="90vw"
                  className="h-full w-full"
                />
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line px-5 py-4 md:px-8">
              <p className="max-w-xl text-xs leading-relaxed text-ivory-muted">{active.alt}</p>
              <div className="flex shrink-0 gap-2">
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="border border-line px-4 py-2 text-[0.6rem] uppercase tracking-eyebrow text-ivory hover:border-champagne hover:text-champagne"
                  aria-label="Previous image"
                >
                  ← Prev
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="border border-line px-4 py-2 text-[0.6rem] uppercase tracking-eyebrow text-ivory hover:border-champagne hover:text-champagne"
                  aria-label="Next image"
                >
                  Next →
                </button>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
