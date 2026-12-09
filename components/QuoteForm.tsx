"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/site.config";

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

const field = "block w-full min-h-12 rounded-none border-2 border-black bg-white px-3 text-base text-black placeholder:text-gray-500";
const label = "mb-1 block text-sm font-bold uppercase tracking-wide text-yellow";

type Props = {
  /** Unique per form instance so field ids never collide */
  idPrefix: string;
  /** Sent with lead_form_submit so you can tell the two forms apart */
  location: string;
};

/**
 * Two-step quote form (project → contact), modeled on the reference's stepped form.
 * The step title is the band's headline. Both steps live in one <form>, so a single
 * submit sends everything to /api/leads. Step navigation needs JS.
 */
export default function QuoteForm({ idPrefix, location, asHeading = false }: Props & { asHeading?: boolean }) {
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
      const res = await fetch("/api/leads", {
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

  const stepTitle = step === 1 ? "Step 1 of 2 — Tell Us About Your Project" : "Step 2 of 2 — Tell Us Where To Reach You";

  return (
    <form action="/api/leads" method="post" onSubmit={onSubmit} noValidate={false} className="relative">
      <Title className="text-center font-display text-2xl leading-tight text-yellow md:text-[2.4rem]" aria-live="polite">
        {stepTitle}
      </Title>

      {/* Step 1 — project */}
      <fieldset ref={step1Ref} hidden={step !== 1} className="mt-6 grid gap-4 md:grid-cols-3">
        <legend className="sr-only">Your project</legend>
        <div>
          <label htmlFor={id("facility")} className={label}>Facility type</label>
          <select id={id("facility")} name="facility_type" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {site.facilityTypes.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("service")} className={label}>Service</label>
          <select id={id("service")} name="service" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {site.serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor={id("sqft")} className={label}>Approx. sq ft</label>
          <input id={id("sqft")} name="sqft" type="text" inputMode="numeric" placeholder="e.g. 12,000" className={field} />
        </div>
      </fieldset>

      {/* Step 2 — contact (kept in the DOM so one submit sends everything) */}
      <fieldset ref={step2Ref} hidden={step !== 2} className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <legend className="sr-only">Your contact details</legend>
        <div>
          <label htmlFor={id("name")} className={label}>Name</label>
          <input id={id("name")} name="name" type="text" autoComplete="name" required={step === 2} minLength={2} placeholder="Name" className={field} />
        </div>
        <div>
          <label htmlFor={id("company")} className={label}>Company/Organization</label>
          <input id={id("company")} name="company" type="text" autoComplete="organization" placeholder="Company" className={field} />
        </div>
        <div>
          <label htmlFor={id("phone")} className={label}>Phone</label>
          <input id={id("phone")} name="phone" type="tel" autoComplete="tel" inputMode="tel" required={step === 2} minLength={10} placeholder="Phone" className={field} />
        </div>
        <div>
          <label htmlFor={id("email")} className={label}>Email</label>
          <input id={id("email")} name="email" type="email" autoComplete="email" required={step === 2} placeholder="Email" className={field} />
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

      <p aria-live="polite" className={`mt-3 text-center font-semibold text-[#ff8a75] ${status === "error" ? "" : "sr-only"}`}>
        {status === "error" ? errorMsg : ""}
      </p>

      <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
        {step === 2 ? (
          <button type="button" onClick={() => setStep(1)} className="min-h-12 px-4 font-semibold uppercase text-white underline">
            ← Back
          </button>
        ) : null}
        <button
          type="submit"
          disabled={status === "sending"}
          className="inline-flex min-h-14 w-full items-center justify-center border-[3px] border-black bg-yellow px-10 font-display text-xl uppercase text-black hover:bg-white disabled:opacity-70 sm:w-auto md:text-2xl"
        >
          {step === 1 ? (
            <>
              Next Step<span aria-hidden="true" className="ml-2 font-sans font-bold">→</span>
            </>
          ) : status === "sending" ? "Sending…" : "Get Quote"}
        </button>
      </div>

      <p className="mt-4 text-center text-xs text-soft">
        By submitting, you agree to be contacted about your project. See our{" "}
        <a href="/privacy" className="underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
