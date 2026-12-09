import { site } from "@/site.config";

export default function TrustStrip() {
  const items = [
    "DIR Registered",
    site.licenseShort,
    "Licensed & Insured",
    `${site.yearsInBusiness} Years`,
    `${site.googleRating}★ Google`,
  ];
  return (
    <section aria-label="Credentials" className="border-b border-line bg-band">
      <ul className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-2 px-4 py-4 text-sm font-semibold md:text-base">
        {items.map((t, i) => (
          <li key={t} className="flex items-center gap-3">
            {i > 0 ? <span aria-hidden="true" className="text-muted">•</span> : null}
            {t}
          </li>
        ))}
      </ul>
    </section>
  );
}
