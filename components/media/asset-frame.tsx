import Image from "next/image";
import { type ProjectAsset } from "@/lib/assets";
import { ArchitecturalPlaceholder } from "@/components/media/architectural-placeholder";

export function HoldBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-champagne/30 bg-ink/70 px-3 py-1.5 text-[0.55rem] uppercase tracking-eyebrow text-champagne backdrop-blur-sm ${className}`}
    >
      <span aria-hidden className="h-1 w-1 rounded-full bg-champagne" />
      Preview only — rights pending
    </span>
  );
}

export function RenderingBadge({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-2 border border-bronze/50 bg-ink/70 px-3 py-1.5 text-[0.55rem] uppercase tracking-eyebrow text-champagne-deep backdrop-blur-sm ${className}`}
    >
      Architectural rendering
    </span>
  );
}

export function AssetFrame({
  asset,
  allowHold,
  className = "",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  priority = false,
  showBadges = true,
}: {
  asset: ProjectAsset;
  allowHold: boolean;
  className?: string;
  sizes?: string;
  priority?: boolean;
  showBadges?: boolean;
}) {
  if (!allowHold) {
    return (
      <ArchitecturalPlaceholder
        variant={
          asset.isRendering ? "rendering" : asset.category === "Exterior photograph" ? "exterior" : "interior"
        }
        seed={asset.width + asset.height}
        className={className}
      />
    );
  }

  return (
    <div className={`relative isolate overflow-hidden bg-ink-800 ${className}`}>
      <Image
        src={asset.src}
        alt={asset.alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover transition-transform duration-[1200ms] ease-luxury group-hover:scale-[1.02]"
      />
      {showBadges ? (
        <div className="pointer-events-none absolute inset-x-0 top-0 flex flex-wrap items-start justify-between gap-2 p-4">
          <HoldBadge />
          {asset.isRendering ? <RenderingBadge /> : null}
        </div>
      ) : null}
    </div>
  );
}
