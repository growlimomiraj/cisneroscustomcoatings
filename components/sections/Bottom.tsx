import { site, faqs, dirLabel } from "@/site.config";
import CtaButtons from "../CtaButtons";

export function FinalCta() {
  return (
    <section className="bg-ink text-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-12 text-center md:py-16">
        <h2 className="text-2xl font-extrabold md:text-3xl">Get a Quote for Your Facility</h2>
        <p className="mt-3 text-gray-200">Free site assessment. Pricing is based on square footage, slab condition and system.</p>
        <CtaButtons location="final_cta" tone="dark" className="mt-8 md:justify-center" />
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 py-12 md:py-16">
      <p className="text-center text-sm font-bold uppercase tracking-wide text-muted">Straight answers</p>
      <h2 className="mt-1 text-center text-2xl font-extrabold md:text-3xl">Commercial Flooring FAQ</h2>
      <div className="mt-6 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group">
            <summary className="flex min-h-12 items-center justify-between gap-4 py-4 font-semibold">
              {f.q}
              <span aria-hidden="true" className="faq-icon text-2xl leading-none text-muted">+</span>
            </summary>
            <p className="pb-4 text-muted">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-band">
      <div className="mx-auto max-w-6xl space-y-1 px-4 py-8 text-sm text-muted">
        <p className="font-bold text-ink">{site.businessName}</p>
        <p>{site.licenseShort} · DIR {dirLabel} · Serving {site.serviceArea}</p>
        <p>
          <a href={site.phoneHref} data-track="phone_click" data-location="footer" className="underline">{site.phoneDisplay}</a>
          {" · "}
          <a href={`mailto:${site.email}`} className="underline">{site.email}</a>
        </p>
        <p>
          © {new Date().getFullYear()} {site.businessName} · <a href="/privacy" className="underline">Privacy Policy</a>
        </p>
      </div>
    </footer>
  );
}
