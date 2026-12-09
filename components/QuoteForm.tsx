"use client";

import { useEffect, useState } from "react";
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

const field =
  "block w-full min-h-12 rounded-md border border-line bg-white px-3 text-base text-ink placeholder:text-gray-500";
const label = "mb-1 block text-sm font-medium text-ink";

export default function QuoteForm() {
  const [attr, setAttr] = useState<Attr>({ gclid: "", utm_source: "", utm_medium: "", utm_campaign: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    setAttr(readAttribution());
    if (new URLSearchParams(window.location.search).get("error")) {
      setStatus("error");
      setErrorMsg("Something went wrong. Please try again or call us.");
    }
  }, []);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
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
      window.dataLayer.push({ event: "lead_form_submit", facility_type: String(data.facility_type || "") });
      window.location.assign(`${site.route}/thank-you`);
    } catch (err) {
      setStatus("error");
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong. Please try again or call us.");
    }
  }

  return (
    <form action="/api/leads" method="post" onSubmit={onSubmit} className="relative space-y-3">
      <div>
        <label htmlFor="f-name" className={label}>Name</label>
        <input id="f-name" name="name" type="text" autoComplete="name" required minLength={2} className={field} />
      </div>
      <div>
        <label htmlFor="f-company" className={label}>Company/Organization</label>
        <input id="f-company" name="company" type="text" autoComplete="organization" className={field} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="f-phone" className={label}>Phone</label>
          <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" required minLength={10} className={field} />
        </div>
        <div>
          <label htmlFor="f-email" className={label}>Email</label>
          <input id="f-email" name="email" type="email" autoComplete="email" required className={field} />
        </div>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor="f-facility" className={label}>Facility type</label>
          <select id="f-facility" name="facility_type" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {site.facilityTypes.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
        <div>
          <label htmlFor="f-service" className={label}>Service</label>
          <select id="f-service" name="service" required defaultValue="" className={field}>
            <option value="" disabled>Select…</option>
            {site.serviceOptions.map((o) => <option key={o} value={o}>{o}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label htmlFor="f-sqft" className={label}>Approx. sq ft</label>
        <input id="f-sqft" name="sqft" type="text" inputMode="numeric" placeholder="e.g. 12,000" className={field} />
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="f-website">Website</label>
        <input id="f-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      {ATTR_KEYS.map((k) => (
        <input key={k} type="hidden" name={k} value={attr[k]} readOnly />
      ))}

      <p aria-live="polite" className={`text-sm font-medium text-red-700 ${status === "error" ? "" : "sr-only"}`}>
        {status === "error" ? errorMsg : ""}
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-accent px-6 text-base font-semibold text-white hover:opacity-90 disabled:opacity-70"
      >
        {status === "sending" ? "Sending…" : "Get Quote"}
      </button>
      <p className="text-xs text-muted">
        By submitting, you agree to be contacted about your project. See our{" "}
        <a href="/privacy" className="underline">Privacy Policy</a>.
      </p>
    </form>
  );
}
