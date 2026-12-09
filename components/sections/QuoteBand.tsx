import { site, dirLabel } from "@/site.config";
import QuoteForm from "../QuoteForm";
import { CheckIcon, PhoneIcon, PinIcon } from "../icons";

/** Closing section: pitch + areas served on the left, second quote card on the right. */
export default function QuoteBand() {
  return (
    <section id="quote-closing" className="bg-lines">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-white">
          <h2 className="text-[1.85rem] font-extrabold leading-tight md:text-[2.6rem]">{site.quoteBand.closingHeading}</h2>
          <p className="mt-4 text-lg text-white/80">{site.quoteBand.closingSub}</p>
          <ul className="mt-6 space-y-2.5">
            {[`${site.license} · Licensed & insured`, `DIR ${dirLabel}`, "BBB listed", `${site.googleRating}★ Google rating`].map((t) => (
              <li key={t} className="flex items-center gap-2.5 font-semibold">
                <CheckIcon className="h-5 w-5 text-orange" /> {t}
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-white/15 bg-white/5 p-6">
            <p className="flex items-center gap-2 font-heading text-lg font-bold">
              <PinIcon className="h-5 w-5 text-orange" /> {site.areas.heading}
            </p>
            <p className="mt-1 text-white/75">{site.areas.sub}.</p>
            <a href={site.phoneHref} data-track="phone_click" data-location="closing_number" className="mt-4 inline-flex items-center gap-2 font-heading text-xl font-bold text-orange hover:underline">
              <PhoneIcon /> {site.phoneDisplay}
            </a>
          </div>
        </div>
        <QuoteForm idPrefix="q2" location="form_closing" />
      </div>
    </section>
  );
}
