import Image from "next/image";
import { site, faqs, dirLabel, basePath } from "@/site.config";
import CtaButtons from "../CtaButtons";
import { MailIcon, PhoneIcon, PinIcon } from "../icons";

/** Orange gradient band with headline + button pair. */
export function CtaBand({ location }: { location: string }) {
  return (
    <section className="bg-brand">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-4 py-12 text-center md:flex-row md:justify-between md:py-14 md:text-left">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-extrabold leading-tight text-white md:text-[2.1rem]">{site.ctaBand.heading}</h2>
          <p className="mt-2 text-white/90">{site.ctaBand.sub}</p>
        </div>
        <div className="flex w-full gap-3 md:w-auto">
          <a
            href={site.phoneHref}
            data-track="phone_click"
            data-location={location}
            aria-label={`Call Now ${site.phoneDisplay}`}
            className="inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-[10px] bg-white px-6 font-heading font-bold text-ink hover:bg-ink hover:text-white md:flex-none md:text-lg"
          >
            <PhoneIcon /> Call Now
          </a>
          <a
            href="#quote"
            data-track="quote_click"
            data-location={location}
            className="inline-flex min-h-[52px] flex-1 items-center justify-center whitespace-nowrap rounded-[10px] border-2 border-white px-6 font-heading font-bold text-white hover:bg-white hover:text-ink md:flex-none md:text-lg"
          >
            Get Quote
          </a>
        </div>
      </div>
    </section>
  );
}

/** Two columns: intro + contact card on the left, accordion on the right. */
export function Faq() {
  return (
    <section id="faq" className="scroll-mt-20 bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 md:py-24 lg:grid-cols-[0.9fr_1.6fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] text-orange-dark">
            <span className="h-0.5 w-8 rounded-full bg-orange" aria-hidden="true" />
            FAQ
          </p>
          <h2 className="mt-3 text-[1.85rem] font-extrabold leading-tight text-ink md:text-[2.6rem]">Questions We Hear Most</h2>
          <p className="mt-4 text-lg text-muted">Straight answers about systems, scheduling and pricing.</p>
          <div className="mt-8 rounded-2xl bg-ink p-6 text-white">
            <p className="font-heading text-lg font-bold">Still have a question?</p>
            <p className="mt-1 text-white/75">Talk to us about your facility.</p>
            <CtaButtons location="faq" tone="dark" className="mt-5" />
          </div>
        </div>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <details key={f.q} name="faq" open={i === 0} className="group rounded-xl border border-line bg-white open:border-orange/50 open:shadow-card">
              <summary className="flex min-h-14 items-center justify-between gap-4 px-5 py-4 font-heading text-[17px] font-bold text-ink">
                {f.q}
                <span aria-hidden="true" className="faq-icon flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-orange-soft text-xl leading-none text-orange-deep">+</span>
              </summary>
              <p className="px-5 pb-5 text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-coal text-white/80">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          {site.logo ? (
            <Image src={site.logo.src} alt={site.businessName} width={site.logo.width} height={site.logo.height} sizes="240px" quality={75} className="h-auto w-[220px] rounded-md" />
          ) : (
            <p className="font-heading text-xl font-extrabold text-white">{site.businessName}</p>
          )}
          <p className="mt-4 text-sm">
            Commercial concrete polishing, epoxy flooring and industrial coatings across {site.serviceArea}.
          </p>
        </div>
        <div>
          <p className="font-heading font-bold text-white">Contact</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} data-track="phone_click" data-location="footer" className="inline-flex items-center gap-2 hover:text-orange">
                <PhoneIcon className="h-4 w-4 text-orange" /> {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 break-all hover:text-orange">
                <MailIcon className="h-4 w-4 shrink-0 text-orange" /> {site.email}
              </a>
            </li>
            <li className="inline-flex items-center gap-2">
              <PinIcon className="h-4 w-4 text-orange" /> Serving {site.serviceArea}
            </li>
            <li>{site.license} · DIR {dirLabel}</li>
          </ul>
        </div>
        <div>
          <p className="font-heading font-bold text-white">Quick links</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.nav.map((n) => (
              <li key={n.href}><a href={`${site.route}${n.href}`} className="hover:text-orange">{n.label}</a></li>
            ))}
            <li><a href={`${basePath}/privacy`} className="hover:text-orange">Privacy Policy</a></li>
          </ul>
        </div>
        <div>
          <p className="font-heading font-bold text-white">Services</p>
          <ul className="mt-4 space-y-2 text-sm">
            {site.services.map((s) => <li key={s.key}>{s.name}</li>)}
            {site.industries.map((i) => <li key={i.key}>{i.name}</li>)}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 md:flex-row">
          <p>© {year} {site.businessName}. All rights reserved.</p>
          <a href={`${basePath}/privacy`} className="hover:text-orange">Privacy Policy</a>
        </div>
      </div>
    </footer>
  );
}

/** Round "back to top" button, bottom-right (sits above the sticky bar on mobile). */
export function BackToTop() {
  return (
    <a href="#top" aria-label="Back to top" className="fixed bottom-24 right-3 z-40 flex h-11 w-11 items-center justify-center rounded-full bg-ink text-white shadow-lift hover:bg-orange-deep md:bottom-6 md:right-6">
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
    </a>
  );
}
