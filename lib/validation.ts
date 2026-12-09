import { site } from "@/site.config";

export type Lead = {
  name: string;
  company: string;
  phone: string;
  email: string;
  facility_type: string;
  service: string;
  sqft: string;
  gclid: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
};

const clean = (v: unknown, max = 200) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f]/g, " ").trim().slice(0, max) : "";

export function parseLead(raw: Record<string, unknown>): { lead?: Lead; errors: string[]; spam: boolean } {
  // Honeypot: real users never see or fill "website"
  const spam = clean(raw.website).length > 0;

  const lead: Lead = {
    name: clean(raw.name, 120),
    company: clean(raw.company, 160),
    phone: clean(raw.phone, 40),
    email: clean(raw.email, 200).toLowerCase(),
    facility_type: clean(raw.facility_type, 40),
    service: clean(raw.service, 40),
    sqft: clean(raw.sqft, 40),
    gclid: clean(raw.gclid, 300),
    utm_source: clean(raw.utm_source, 200),
    utm_medium: clean(raw.utm_medium, 200),
    utm_campaign: clean(raw.utm_campaign, 200),
  };

  const errors: string[] = [];
  if (lead.name.length < 2) errors.push("Please enter your name.");
  if (lead.phone.replace(/\D/g, "").length < 10) errors.push("Please enter a valid phone number.");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) errors.push("Please enter a valid email.");
  if (lead.facility_type && !(site.facilityTypes as readonly string[]).includes(lead.facility_type)) errors.push("Please choose a facility type.");
  if (lead.service && !(site.serviceOptions as readonly string[]).includes(lead.service)) errors.push("Please choose a service.");

  return { lead: errors.length ? undefined : lead, errors, spam };
}
