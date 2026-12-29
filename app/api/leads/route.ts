import { NextResponse } from "next/server";
import { site } from "@/site.config";
import { parseLead, type Lead } from "@/lib/validation";

// Webflow Cloud runs route handlers on the Edge runtime (fetch-only code, no Node APIs needed).
export const runtime = "edge";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

async function saveToSupabase(lead: Lead) {
  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !key) throw new Error("Supabase not configured");
  const res = await fetch(`${url.replace(/\/$/, "")}/rest/v1/leads`, {
    method: "POST",
    headers: {
      apikey: key,
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify({ ...lead, service_line: "commercial" }),
  });
  if (!res.ok) throw new Error(`Supabase ${res.status}: ${await res.text()}`);
}

async function sendEmail(lead: Lead) {
  const key = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_EMAIL;
  const from = process.env.RESEND_FROM;
  if (!key || !to || !from) throw new Error("Resend not configured");
  const rows: [string, string][] = [
    ["Name", lead.name],
    ["Company", lead.company],
    ["Phone", lead.phone],
    ["Email", lead.email],
    ["Facility type", lead.facility_type],
    ["Service", lead.service],
    ["Approx. sq ft", lead.sqft],
    ["gclid", lead.gclid],
    ["UTM", [lead.utm_source, lead.utm_medium, lead.utm_campaign].filter(Boolean).join(" / ")],
  ];
  const html = `<h2>New commercial flooring lead</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${esc(k)}</b></td><td>${esc(v || "—")}</td></tr>`)
    .join("")}</table>`;
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: to.split(",").map((s) => s.trim()),
      reply_to: lead.email,
      subject: `New commercial lead: ${lead.facility_type || "Facility"} — ${lead.name}`,
      html,
    }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}

export async function POST(req: Request) {
  const isJson = (req.headers.get("content-type") || "").includes("application/json");
  let raw: Record<string, unknown> = {};
  try {
    raw = isJson ? await req.json() : Object.fromEntries((await req.formData()).entries());
  } catch {
    return respond(isJson, req, false, ["Invalid request."], 400);
  }

  const { lead, errors, spam } = parseLead(raw);
  // Honeypot hit: pretend success, store nothing.
  if (spam) return respond(isJson, req, true);
  if (!lead) return respond(isJson, req, false, errors, 422);

  // Store + notify in parallel; the lead counts as captured if either succeeds.
  const results = await Promise.allSettled([saveToSupabase(lead), sendEmail(lead)]);
  results.forEach((r) => r.status === "rejected" && console.error("[leads]", r.reason));
  const ok = results.some((r) => r.status === "fulfilled");
  if (!ok) return respond(isJson, req, false, ["We couldn't send your request. Please call us."], 500);

  return respond(isJson, req, true);
}

/** JSON for the enhanced form; 303 redirects for the no-JS fallback. */
function respond(isJson: boolean, req: Request, ok: boolean, errors: string[] = [], status = 200) {
  if (isJson) return NextResponse.json({ ok, errors }, { status: ok ? 200 : status });
  const dest = ok ? `${site.route}/thank-you` : `${site.route || "/"}?error=1#quote`;
  // Path-only Location: the browser resolves it against the public URL, whatever host the function sees.
  return new NextResponse(null, { status: 303, headers: { Location: dest } });
}
