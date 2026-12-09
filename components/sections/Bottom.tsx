import Image from "next/image";
import { site, faqs, dirLabel } from "@/site.config";
import CtaButtons from "../CtaButtons";
import { PhoneIcon } from "../icons";

/** Black call bar: headline + tagline | dashed divider | stacked button pair. */
export function CallBar({ location }: { location: string }) {
  return (
    <section className="border-y-[3px] border-yellow bg-black">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-10 text-center md:flex-row md:justify-between md:text-left">
        <div>
          <h2 className="font-display text-[1.9rem] leading-tight text-white md:text-5xl">{site.callBar.heading}</h2>
          <p className="mt-2 text-lg font-semibold text-yellow">{site.callBar.sub}</p>
        </div>
        <div className="flex w-full items-center gap-8 md:w-auto">
          <span aria-hidden="true" className="hidden h-24 border-l-[3px] border-dashed border-white md:block" />
          <CtaButtons location={location} stacked />
        </div>
      </div>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="bg-black">
      <div className="mx-auto max-w-5xl px-4 py-14 md:py-20">
        <div className="text-center">
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-yellow">Straight answers</p>
          <h2 className="mt-2 font-display text-[1.9rem] leading-tight text-white md:text-5xl">Commercial Flooring FAQs</h2>
        </div>
        <div className="mt-10 divide-y divide-line border-y border-line">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group">
              <summary className="flex min-h-14 items-center justify-between gap-4 py-5 text-lg font-bold text-yellow md:text-xl">
                {f.q}
                <span aria-hidden="true" className="faq-icon text-3xl leading-none text-yellow">+</span>
              </summary>
              <p className="pb-5 text-lg text-white">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Areas() {
  return (
    <section id="areas" className="bg-yellow-grad border-t-[3px] border-black">
      <div className="mx-auto max-w-7xl px-4 py-12 text-center md:py-16">
        <h2 className="font-display text-[2.2rem] leading-none text-black md:text-6xl">{site.areas.heading}</h2>
        <p className="mt-3 text-xl font-bold text-black">{site.areas.sub}</p>
        <p className="mt-6 inline-flex items-center gap-2 text-lg font-bold text-black">
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z" /></svg>
          {site.serviceArea}
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-texture">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3">
        <div>
          {site.logo ? (
            <Image src={site.logo.src} alt={site.businessName} width={site.logo.width} height={site.logo.height} sizes="260px" quality={75} className="h-auto w-[260px]" />
          ) : (
            <p className="font-display uppercase leading-[0.95]">
              <span className="block text-3xl text-yellow">Cisneros</span>
              <span className="block text-sm text-white">Decorative Concrete</span>
            </p>
          )}
          <ul className="mt-5 space-y-2 text-white">
            <li>{site.license}</li>
            <li>DIR {dirLabel}</li>
            <li>
              <a href={`mailto:${site.email}`} className="hover:text-yellow">{site.email}</a>
            </li>
            <li>
              <a href={site.phoneHref} data-track="phone_click" data-location="footer" className="inline-flex items-center gap-2 hover:text-yellow">
                <PhoneIcon className="h-4 w-4" /> {site.phoneDisplay}
              </a>
            </li>
          </ul>
        </div>
        <div>
          <p className="font-display text-2xl uppercase text-yellow">Quick links</p>
          <ul className="mt-4 space-y-2 text-white">
            {site.nav.map((n) => (
              <li key={n.href}><a href={`${site.route}${n.href}`} className="hover:text-yellow">› {n.label}</a></li>
            ))}
            <li><a href="/privacy" className="hover:text-yellow">› Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <p className="font-display text-2xl uppercase text-yellow">Services offered</p>
          <ul className="mt-4 space-y-2 text-white">
            {site.services.map((s) => <li key={s.key}>› {s.name}</li>)}
            {site.industries.map((i) => <li key={i.key}>› {i.name}</li>)}
          </ul>
        </div>
      </div>
      <div className="bg-yellow-grad">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-3 text-sm font-bold uppercase text-black md:flex-row">
          <p>© {year} {site.businessName}. All rights reserved · Serving {site.serviceArea}</p>
          <a href="/privacy" className="underline">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

/** Square "back to top" button, bottom-right (sits above the sticky bar on mobile). */
export function BackToTop() {
  return (
    <a href="#top" aria-label="Back to top" className="fixed bottom-20 right-3 z-40 flex h-11 w-11 items-center justify-center border-2 border-black bg-navy text-xl font-bold text-yellow md:bottom-5 md:right-5">
      ↑
    </a>
  );
}
