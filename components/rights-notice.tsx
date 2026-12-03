import Link from "next/link";

export function RightsNotice({ className = "" }: { className?: string }) {
  return (
    <aside className={`border border-champagne/25 bg-champagne/[0.03] p-6 md:p-8 ${className}`}>
      <p className="text-[0.62rem] uppercase tracking-eyebrow text-champagne">Imagery &amp; content status</p>
      <div className="mt-4 grid gap-6 md:grid-cols-2">
        <p className="text-sm leading-relaxed text-ivory-muted">
          Every photograph and rendering in this development preview is held pending property-identity
          confirmation and written commercial permission. Images are shown locally for review only and
          are withheld from production builds.
        </p>
        <div className="text-sm leading-relaxed text-ivory-muted">
          <p>
            Renderings are labelled as illustrative and are never presented as photographs of completed
            buildings.
          </p>
          <Link
            href="/contact"
            className="mt-3 inline-flex border-b border-champagne/50 pb-0.5 text-[0.66rem] uppercase tracking-eyebrow text-champagne hover:border-champagne"
          >
            Rights &amp; press enquiries
          </Link>
        </div>
      </div>
    </aside>
  );
}
