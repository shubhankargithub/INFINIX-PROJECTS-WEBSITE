import Link from "next/link";
import { type Project } from "@/lib/projects";
import { getAsset } from "@/lib/assets";
import { AssetFrame } from "@/components/media/asset-frame";

export function ProjectCard({
  project,
  allowHold,
  priority = false,
  className = "",
  aspect = "aspect-[4/5]",
}: {
  project: Project;
  allowHold: boolean;
  priority?: boolean;
  className?: string;
  aspect?: string;
}) {
  const asset = getAsset(project.heroAsset);

  return (
    <article className={`group ${className}`}>
      <Link href={`/projects/${project.slug}`} className="block">
        <div className="relative overflow-hidden">
          <AssetFrame
            asset={asset}
            allowHold={allowHold}
            priority={priority}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className={`${aspect} w-full`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-70" />
          <span className="absolute left-5 top-5 font-display text-sm tracking-[0.3em] text-ivory/80">
            {project.index}
          </span>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4 border-t border-line pt-4">
          <div>
            <h3 className="font-display text-2xl font-light tracking-tight transition-colors duration-500 group-hover:text-champagne md:text-[1.7rem]">
              {project.name}
            </h3>
            <p className="mt-1 text-[0.65rem] uppercase tracking-eyebrow text-ivory-faint">
              {project.locality} · {project.city}
            </p>
          </div>
          <span
            aria-hidden
            className="mt-1 text-champagne transition-transform duration-500 ease-luxury group-hover:translate-x-1"
          >
            →
          </span>
        </div>
      </Link>
    </article>
  );
}
