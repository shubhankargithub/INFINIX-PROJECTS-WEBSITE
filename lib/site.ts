export type NavItem = { label: string; href: string };

export const site = {
  name: "Infinix Projects",
  legalName: "", // Pending client confirmation — do not display until set.
  tagline: "Commercial addresses across Bengaluru.",
  description:
    "Infinix Projects is a commercial real-estate portfolio of three addresses in Bengaluru — Infinix Square, Infinix Pearl and Infinix Palladium.",
  url: process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") || "http://localhost:3000",
  locale: "en_IN",
  contact: {
    email: "", // Pending client confirmation.
    phone: "", // Pending client confirmation.
    address: "", // Pending client confirmation.
    hours: "", // Pending client confirmation.
  },
  social: [] as { label: string; href: string }[],
  nav: [
    { label: "Portfolio", href: "/projects" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ] as NavItem[],
} as const;

export const isSet = (value?: string | null): value is string =>
  typeof value === "string" && value.trim().length > 0;

/**
 * HOLD assets may be shown in local development only.
 * Explicit opt-in via SHOW_HOLD_ASSETS=true overrides the environment default.
 * Production stays false unless an operator deliberately sets the flag.
 */
export const showHoldAssets =
  process.env.SHOW_HOLD_ASSETS === "true" ||
  (process.env.SHOW_HOLD_ASSETS !== "false" && process.env.NODE_ENV !== "production");

export const enquiryConfigured = Boolean(
  process.env.ENQUIRY_WEBHOOK_URL || process.env.RESEND_API_KEY
);
