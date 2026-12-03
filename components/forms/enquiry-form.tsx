"use client";

import { useMemo, useState } from "react";
import { projects } from "@/lib/projects";
import { Button } from "@/components/ui/button";

type Status = "idle" | "submitting" | "success" | "error";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function EnquiryForm({ enabled }: { enabled: boolean }) {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string>("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [values, setValues] = useState({
    name: "",
    email: "",
    phone: "",
    project: "",
    message: "",
    consent: false,
    company_website: "",
  });

  const projectOptions = useMemo(
    () => [{ value: "", label: "No specific project" }, ...projects.map((p) => ({ value: p.name, label: p.name }))],
    []
  );

  const set = (key: keyof typeof values, value: string | boolean) =>
    setValues((v) => ({ ...v, [key]: value }));

  const validate = () => {
    const next: Record<string, string> = {};
    if (values.name.trim().length < 2) next.name = "Please enter your name.";
    if (!emailPattern.test(values.email.trim())) next.email = "Please enter a valid email address.";
    if (values.message.trim().length < 10) next.message = "Please add at least a short sentence (10+ characters).";
    if (!values.consent) next.consent = "Please confirm you agree to be contacted about this enquiry.";
    return next;
  };

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!enabled || status === "submitting") return;
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("error");
      setMessage("Please correct the highlighted fields.");
      return;
    }

    setStatus("submitting");
    setMessage("");

    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; message?: string };

      if (!res.ok) {
        setStatus("error");
        setMessage(
          data.message ||
            (data.error === "not_configured"
              ? "Enquiry delivery is not configured on this environment."
              : "We could not send your enquiry. Please try again later.")
        );
        return;
      }

      setStatus("success");
      setValues({ name: "", email: "", phone: "", project: "", message: "", consent: false, company_website: "" });
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  const fieldClass =
    "mt-2 w-full border border-line bg-ink px-4 py-3 text-sm text-ivory placeholder:text-ivory-faint/60 transition-colors focus:border-champagne focus:outline-none disabled:opacity-50";

  if (status === "success") {
    return (
      <div role="status" className="border border-champagne/40 bg-ink-800 p-8">
        <p className="eyebrow">Enquiry received</p>
        <h3 className="mt-4 font-display text-3xl font-light">Thank you.</h3>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-ivory-muted">
          Your enquiry was delivered to the project team. A reply will be sent to the email address you
          provided.
        </p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setMessage("");
          }}
          className="mt-6 border-b border-champagne/50 pb-1 text-[0.66rem] uppercase tracking-eyebrow text-champagne"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="flex flex-col gap-6">
      {!enabled ? (
        <div className="border border-champagne/30 bg-champagne/[0.04] p-5 text-sm leading-relaxed text-ivory-muted">
          <p className="text-[0.62rem] uppercase tracking-eyebrow text-champagne">Not yet connected</p>
          <p className="mt-2">
            Enquiry delivery has not been configured for this environment, so the form is disabled. No
            message will be silently discarded and no success state is simulated. Configure{" "}
            <code className="text-ivory">ENQUIRY_WEBHOOK_URL</code> or{" "}
            <code className="text-ivory">RESEND_API_KEY</code> to enable it.
          </p>
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor="name" className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
            Name <span aria-hidden className="text-champagne">*</span>
          </label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "name-error" : undefined}
            disabled={!enabled}
            className={fieldClass}
            placeholder="Your full name"
          />
          {errors.name ? (
            <p id="name-error" className="mt-2 text-xs text-red-300">
              {errors.name}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="email" className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
            Email <span aria-hidden className="text-champagne">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={values.email}
            onChange={(e) => set("email", e.target.value)}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={!enabled}
            className={fieldClass}
            placeholder="you@company.com"
          />
          {errors.email ? (
            <p id="email-error" className="mt-2 text-xs text-red-300">
              {errors.email}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="phone" className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
            Phone <span className="text-ivory-faint/60">(optional)</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            disabled={!enabled}
            className={fieldClass}
            placeholder="+91"
          />
        </div>

        <div>
          <label htmlFor="project" className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
            Project
          </label>
          <select
            id="project"
            name="project"
            value={values.project}
            onChange={(e) => set("project", e.target.value)}
            disabled={!enabled}
            className={fieldClass}
          >
            {projectOptions.map((o) => (
              <option key={o.value} value={o.value} className="bg-ink">
                {o.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="message" className="text-[0.62rem] uppercase tracking-eyebrow text-ivory-faint">
          Message <span aria-hidden className="text-champagne">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "message-error" : undefined}
          disabled={!enabled}
          className={fieldClass}
          placeholder="Tell us what you are looking for."
        />
        {errors.message ? (
          <p id="message-error" className="mt-2 text-xs text-red-300">
            {errors.message}
          </p>
        ) : null}
      </div>

      <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company_website">Leave this field empty</label>
        <input
          id="company_website"
          name="company_website"
          tabIndex={-1}
          autoComplete="off"
          value={values.company_website}
          onChange={(e) => set("company_website", e.target.value)}
          disabled={!enabled}
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ivory-muted">
          <input
            type="checkbox"
            name="consent"
            checked={values.consent}
            onChange={(e) => set("consent", e.target.checked)}
            aria-invalid={Boolean(errors.consent)}
            aria-describedby={errors.consent ? "consent-error" : undefined}
            disabled={!enabled}
            className="mt-0.5 h-4 w-4 shrink-0 accent-champagne"
          />
          <span>
            I agree to be contacted about this enquiry. My details will only be used to respond to it.
          </span>
        </label>
        {errors.consent ? (
          <p id="consent-error" className="mt-2 text-xs text-red-300">
            {errors.consent}
          </p>
        ) : null}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <Button type="submit" disabled={!enabled || status === "submitting"}>
          {status === "submitting" ? "Sending…" : "Send enquiry"}
        </Button>
        <p aria-live="polite" className={`text-xs ${status === "error" ? "text-red-300" : "text-ivory-faint"}`}>
          {message || (enabled ? "We aim to respond within two business days." : "Form disabled until delivery is configured.")}
        </p>
      </div>
    </form>
  );
}
