import { type ReactNode } from "react";

export type EyebrowProps = { children: ReactNode; className?: string };

export function Eyebrow({ children, className = "" }: EyebrowProps) {
  return (
    <p className={`eyebrow flex items-center gap-3 ${className}`}>
      <span aria-hidden className="h-px w-8 bg-champagne/60" />
      {children}
    </p>
  );
}
