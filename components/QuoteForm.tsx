"use client";

import { useEffect, useRef, useState } from "react";
import { site, basePath } from "@/site.config";

const ATTR_KEYS = ["gclid", "utm_source", "utm_medium", "utm_campaign"] as const;
type Attr = Record<(typeof ATTR_KEYS)[number], string>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

/** Reads gclid/UTMs from the URL into sessionStorage so they survive in-page navigation. */
function readAttribution(): Attr {
  const out = { gclid: "", utm_source: "", utm_medium: "", utm_campaign: "" } as Attr;
  try {
    const params = new URLSearchParams(window.location.search);
    for (const k of ATTR_KEYS) {
      const fromUrl = params.get(k);
      if (fromUrl) sessionStorage.setItem(k, fromUrl);
      out[k] = fromUrl || sessionStorage.getItem(k) || "";
    }
  } catch {
    /* sessionStorage can be blocked; URL values still work */
  }
  return out;
}

const field =
  "block w-full min-h-12 rounded-lg border border-line bg-cloud px-3.5 text-base text-ink placeholder:text-muted/80 focus:border-orange focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange/30";
const label = "mb-1.5 block text-sm font-semibold text-ink";

type Props = {
  /** Unique per form instance so field ids never collide */
  idPrefix: string;
  /** Sent with lead_form_submit so you can tell the two forms apart */
  location: string;
  /** Render the card title as an <h2> (true where the form is a section's main heading) */
  asHeading?: boolean;
};

/**
 * Two-step quote card (project → contact) with a progress bar. Both steps live in one <form>,
 * so a single submit sends everything to /api/leads. Step navigation needs JS.
 */
export default function QuoteForm({ idPrefix, location, asHeading = false }: Props) {
  const Title = asHeading ? "h2" : "p";
  const [attr, setAttr] = useState<Attr>({ gclid: "", utm_source: "", utm_medium: "", utm_campaign: "" });
  const [step, setStep] = useState<1 | 2>(1);
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const step1Ref = useRef<HTMLFieldSetElement>(null);
  const step2Ref = useRef<HTMLFieldSetElement>(null);
  const id = (name: string) => `${idPrefix}-${name}`;

  useEffect(() => {
    setAttr(readAttribution());
    if (new URLSearchParams(window.location.search).get("error")) {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or call us.");
    }
  }, []);

  function goNext() {
    const fields = step1Ref.current?.querySelectorAll<HTMLInputElement | HTMLSelectElement>("input, select") ?? [];
    for (const f of fields) {
      if (!f.checkValidity()) {
        f.reportValidity();
        return;
      }
    }
    setStep(2);
    requestAnimationFrame(() => step2Ref.current?.querySelector<HTMLInputElement>("input")?.focus());
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (step === 1) return goNext();
    if (status === "sending") return;
    setStatus("sending");
    setErrorMsg("");
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const res = await fetch(`${basePath}/api/leads`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = (await res.json().catch(() => ({}))) as { ok?: boolean; errors?: string[] };
      if (!res.ok || !json.ok) throw new Error(json.errors?.join(" ") || "Something went wrong. Please try again or call us.");
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: "lead_form_submit", facility_type: String(data.facility_type || ""), location });
      window.location.assign(`${site.route}/thank-you`);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again or call us.");
    }
  }

  return (
    <form action={`${basePath}/api/leads`} method="post" onSubmit={onSubmit} className="relative rounded-2xl bg-white p-6 text-body shadow-lift md:p-8">
      <Title className="font-heading text-2xl font-extrabold text-ink md:text-[1.7rem]">Get Your Free Quote</Title>
      <p className="mt-1 text-sm text-muted">Free site assessment · No obligation</p>

      {/* Progress */}
      <div className="mt-5" aria-live="polite">
        <div className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider">
          <span className="text-orange-deep">Step {step} of 2</span>
          <span className="text-muted">{step === 1 ? "Your project" : "Your contact details"}</span>
        </div>
        <div className="mt-2 grid grid-cols-2 gap-1.5" aria-hidden="true">
          <span className="h-1.5 rounded-full bg-orange" />
          <span className={`h-1.5 rounded-full ${step === 2 ? "bg-orange" : "bg-line"}`} />
        </div>
      </div>

      {/* Step 1 — project */}
      <fieldset ref={step1Ref} hidden={step !== 1} className="mt-5 space-y-4">
        <legend className="sr-only">Your project</legend>
        <div>
          <label htmlFor={id("facility")} className={label}>Facility type</label>
          <select id={id("facility")} name="facility_type" required defaultValue="" className={field}>
            <option value="" disabled>Select facility type</option>
            {site.facilityTypes.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor={id("service")} className={label}>Service</label>
            <select id={id("service")} name="service" required defaultValue="" className={field}>
              <option value="" disabled>Select service</option>
              {site.serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
            </select>
          </div>
          <div>
            <label htmlFor={id("sqft")} className={label}>Approx. sq ft</label>
            <input id={id("sqft")} name="sqft" type="text" inputMode="numeric" placeholder="e.g. 12,000" className={field} />
          </div>
        </div>
      </fieldset>

      {/* Step 2 — contact (kept in the DOM so one submit sends everything) */}
      <fieldset ref={step2Ref} hidden={step !== 2} className="mt-5 grid gap-4 sm:grid-cols-2">
        <legend className="sr-only">Your contact details</legend>
        <div>
          <label htmlFor={id("name")} className={label}>Name</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required={step === 2} minLength={2} className={field} />
        </div>
        <div>
          <label htmlFor={id("company")} className={label}>Company/Organization</label>
          <input id={id("company")} name="company" type="text" autoComplete="organization" className={field} />
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>Phone</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required={step === 2} minLength={10} className={field} />
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>Email</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required={step === 2} className={field} />
        </div>
      </fieldset>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={id("website")}>Website</label>
        <input id={id("website")} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {ATTR_KEYS.map((k) => (
        <input key={k} type="hidden" name={k} value={attr[k]} readOnly />
      ))}

      <p aria-live="polite" className={`mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-danger ${status === "error" ? "" : "sr-only"}`}>
        {status === "error" ? errorMsg : ""}
      </p>

      <div className="mt-5 flex items-center gap-3">
        {step === 2 ? (
          <button type="button" onClick={() => setStep(1)} className="min-h-[52px] rounded-[10px] border border-line px-4 font-semibold text-ink hover:bg-cloud">
            Back
          </button>
        ) : null}
        <button
          type="submit"
          disabled={status === "sending"}
          className="bg-brand inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[10px] px-6 font-heading text-lg font-bold text-white disabled:opacity-70"
        >
          {step === 1 ? "Continue" : status === "sending" ? "Sending…" : "Get Quote"}
        </button>
      </div>

      <p className="mt-4 text-xs leading-relaxed text-muted">
        By submitting, you agree to be contacted about your project. See our{" "}
        <a href={`${basePath}/privacy`} className="font-semibold text-ink underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
