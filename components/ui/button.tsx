import Link from "next/link";
import { type ReactNode } from "react";

type Variant = "solid" | "outline" | "text";

const styles: Record<Variant, string> = {
  solid:
    "bg-champagne text-ink hover:bg-champagne-bright border border-champagne hover:border-champagne-bright",
  outline:
    "border border-ivory/25 text-ivory hover:border-champagne hover:text-champagne bg-transparent",
  text: "text-ivory hover:text-champagne border-b border-transparent hover:border-champagne/50 px-0 py-0",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  className = "",
  ariaLabel,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  className?: string;
  ariaLabel?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-3 text-[0.72rem] font-medium uppercase tracking-eyebrow transition-all duration-500 ease-luxury";
  const pad = variant === "text" ? "" : "px-7 py-4";
  return (
    <Link href={href} aria-label={ariaLabel} className={`${base} ${styles[variant]} ${pad} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({
  children,
  onClick,
  disabled,
  type = "button",
  variant = "solid",
  className = "",
}: {
  children: ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  type?: "button" | "submit";
  variant?: Variant;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-3 text-[0.72rem] font-medium uppercase tracking-eyebrow transition-all duration-500 ease-luxury disabled:cursor-not-allowed disabled:opacity-40";
  const pad = variant === "text" ? "" : "px-7 py-4";
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[variant]} ${pad} ${className}`}
    >
      {children}
    </button>
  );
}
