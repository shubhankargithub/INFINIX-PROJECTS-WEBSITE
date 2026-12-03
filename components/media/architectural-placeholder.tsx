import { type ProjectAsset } from "@/lib/assets";

/**
 * Pure, deterministic architectural line-art used whenever a HOLD asset is
 * not permitted to render (production) or an image is missing.
 * It is intentionally illustrative — never a substitute photograph.
 */
export function ArchitecturalPlaceholder({
  variant,
  seed = 0,
  className = "",
  label,
}: {
  variant: "exterior" | "interior" | "rendering";
  seed?: number;
  className?: string;
  label?: string;
}) {
  const shift = (seed % 5) * 24;

  return (
    <div
      className={`relative isolate overflow-hidden bg-ink-800 ${className}`}
      role="img"
      aria-label={label ?? "Illustrative architectural placeholder"}
    >
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
        aria-hidden
      >
        <defs>
          <linearGradient id={`sky-${variant}-${seed}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#14171b" />
            <stop offset="55%" stopColor="#0d0f12" />
            <stop offset="100%" stopColor="#08090a" />
          </linearGradient>
          <linearGradient id={`glow-${variant}-${seed}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d8c19a" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#d8c19a" stopOpacity="0" />
          </linearGradient>
        </defs>

        <rect width="1200" height="800" fill={`url(#sky-${variant}-${seed})`} />
        <circle cx={880 - shift} cy="210" r="150" fill={`url(#glow-${variant}-${seed})`} />
        <circle cx={880 - shift} cy="210" r="54" fill="none" stroke="#d8c19a" strokeOpacity="0.28" />

        {variant === "exterior" && (
          <g stroke="#d8c19a" strokeOpacity="0.32" fill="none">
            <path d="M0 640 H1200" strokeOpacity="0.18" />
            <path d={`M${120 + shift} 640 V300 H300 V640`} />
            <path d={`M${120 + shift} 360 H300`} strokeOpacity="0.14" />
            <path d={`M${120 + shift} 420 H300`} strokeOpacity="0.14" />
            <path d={`M${120 + shift} 480 H300`} strokeOpacity="0.14" />
            <path d={`M${120 + shift} 540 H300`} strokeOpacity="0.14" />
            <path d="M360 640 V210 H520 V640" />
            <path d="M360 260 H520 M360 320 H520 M360 380 H520 M360 440 H520 M360 500 H520 M360 560 H520" strokeOpacity="0.12" />
            <path d="M590 640 V380 H700 V640" strokeOpacity="0.25" />
            <path d="M760 640 V150 H980 V640" strokeOpacity="0.4" />
            <path d="M760 210 H980 M760 280 H980 M760 350 H980 M760 420 H980 M760 490 H980 M760 560 H980" strokeOpacity="0.16" />
            <path d="M1040 640 V460 H1140 V640" strokeOpacity="0.2" />
            <path d="M0 700 H1200" strokeOpacity="0.1" />
          </g>
        )}

        {variant === "interior" && (
          <g stroke="#d8c19a" fill="none">
            <path d="M220 700 L470 470 H960 L1180 700" strokeOpacity="0.3" />
            <path d="M470 470 V180 H960 V470" strokeOpacity="0.28" />
            <path d="M220 180 H470 M960 180 H1180" strokeOpacity="0.14" />
            <path d="M470 470 L220 700 M960 470 L1180 700" strokeOpacity="0.18" />
            <path d="M700 470 V180" strokeOpacity="0.12" />
            <path d="M470 300 H960 M470 375 H960" strokeOpacity="0.12" />
            <rect x="640" y="560" width="240" height="70" rx="2" strokeOpacity="0.22" />
            <rect x="680" y="505" width="160" height="55" rx="2" strokeOpacity="0.16" />
            <circle cx="760" cy="440" r="26" strokeOpacity="0.2" />
            <path d="M760 466 V560" strokeOpacity="0.14" />
          </g>
        )}

        {variant === "rendering" && (
          <g stroke="#d8c19a" fill="none">
            <path d="M0 620 H1200" strokeOpacity="0.16" />
            <path d="M180 620 V250 L360 190 V620" strokeOpacity="0.4" />
            <path d="M180 250 L360 190" strokeOpacity="0.4" />
            <path d="M360 620 V300 L560 250 V620" strokeOpacity="0.32" />
            <path d="M560 620 V360 L720 320 V620" strokeOpacity="0.24" />
            <path d="M180 300 H360 M180 360 H360 M180 420 H360 M180 480 H360 M180 540 H360" strokeOpacity="0.12" />
            <path d="M360 360 H560 M360 420 H560 M360 480 H560 M360 540 H560" strokeOpacity="0.12" />
            <path d="M720 620 V200 H980 V620" strokeOpacity="0.45" />
            <path d="M720 260 H980 M720 330 H980 M720 400 H980 M720 470 H980 M720 540 H980" strokeOpacity="0.14" />
            <path d="M180 700 L980 700" strokeOpacity="0.08" strokeDasharray="4 10" />
          </g>
        )}

        <g opacity="0.5">
          <path d="M0 720 H1200" stroke="#f3eee4" strokeOpacity="0.06" />
          <path d="M0 760 H1200" stroke="#f3eee4" strokeOpacity="0.04" />
        </g>
      </svg>

      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-gradient-to-t from-ink via-ink/70 to-transparent p-5 md:p-7">
        <div>
          <p className="text-[0.6rem] uppercase tracking-eyebrow text-champagne">
            {variant === "rendering" ? "Architectural rendering" : "Illustrative placeholder"}
          </p>
          <p className="mt-1.5 max-w-md text-[0.7rem] leading-relaxed text-ivory-faint">
            {variant === "rendering"
              ? "Illustrative visual — not a photograph of a completed building."
              : "Placeholder artwork. No cleared property photograph is available for this view."}
          </p>
        </div>
        <span
          aria-hidden
          className="hidden shrink-0 border border-line px-3 py-1.5 text-[0.55rem] uppercase tracking-eyebrow text-ivory-faint sm:block"
        >
          Infinix
        </span>
      </div>
    </div>
  );
}
