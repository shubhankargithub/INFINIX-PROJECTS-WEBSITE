import { NextResponse } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  project?: unknown;
  message?: unknown;
  consent?: unknown;
  company_website?: unknown;
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, { count: number; reset: number }>();
const WINDOW_MS = 60_000;
const LIMIT = 5;

function rateLimited(key: string) {
  const now = Date.now();
  const entry = hits.get(key);
  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > LIMIT;
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (rateLimited(ip)) {
    return NextResponse.json(
      { error: "rate_limited", message: "Too many enquiries in a short period. Please try again shortly." },
      { status: 429 }
    );
  }

  let body: Payload;
  try {
    body = (await request.json()) as Payload;
  } catch {
    return NextResponse.json({ error: "bad_request", message: "Invalid request body." }, { status: 400 });
  }

  // Honeypot: accept silently, never deliver.
  if (str(body.company_website)) {
    return NextResponse.json({ ok: true });
  }

  const name = str(body.name);
  const email = str(body.email);
  const phone = str(body.phone);
  const project = str(body.project);
  const message = str(body.message);
  const consent = body.consent === true;

  if (name.length < 2 || name.length > 120) {
    return NextResponse.json({ error: "invalid_name", message: "Please provide a valid name." }, { status: 422 });
  }
  if (!EMAIL.test(email) || email.length > 200) {
    return NextResponse.json({ error: "invalid_email", message: "Please provide a valid email address." }, { status: 422 });
  }
  if (message.length < 10 || message.length > 4000) {
    return NextResponse.json(
      { error: "invalid_message", message: "Please provide a message between 10 and 4000 characters." },
      { status: 422 }
    );
  }
  if (!consent) {
    return NextResponse.json({ error: "consent_required", message: "Consent is required." }, { status: 422 });
  }

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;

  if (!webhook && !(resendKey && to && from)) {
    return NextResponse.json(
      {
        error: "not_configured",
        message: "Enquiry delivery is not configured on this environment. Nothing was sent.",
      },
      { status: 503 }
    );
  }

  const payload = {
    name,
    email,
    phone,
    project,
    message,
    submittedAt: new Date().toISOString(),
    source: "infinix-projects-website",
    ip,
  };

  try {
    if (webhook) {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    } else {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from,
          to: [to],
          reply_to: email,
          subject: `Website enquiry — ${project || "General"}`,
          text: `Name: ${name}\nEmail: ${email}\nPhone: ${phone || "—"}\nProject: ${project || "—"}\n\n${message}`,
        }),
      });
      if (!res.ok) throw new Error(`Email provider responded ${res.status}`);
    }
  } catch (error) {
    console.error("[enquiry] delivery failed", error);
    return NextResponse.json(
      { error: "delivery_failed", message: "Delivery failed. Please try again later." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}

export function GET() {
  return NextResponse.json({ error: "method_not_allowed" }, { status: 405 });
}
