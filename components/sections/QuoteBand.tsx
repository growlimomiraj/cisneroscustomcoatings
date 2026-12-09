import { site, dirLabel } from "@/site.config";
import QuoteForm from "../QuoteForm";

type Props = { variant: "top" | "closing" };

/** Full-width textured form band. "top" sits right under the hero and is the #quote target. */
export default function QuoteBand({ variant }: Props) {
  const top = variant === "top";
  return (
    <section id={top ? "quote" : "quote-closing"} className="bg-texture">
      <div className="mx-auto max-w-5xl px-4 py-12 md:py-16">
        {!top ? (
          <h2 className="mb-6 text-center font-display text-[1.9rem] leading-tight text-white md:text-5xl">
            {site.quoteBand.closingHeading}
          </h2>
        ) : null}
        <QuoteForm idPrefix={top ? "q1" : "q2"} location={top ? "form_top" : "form_closing"} asHeading={top} />
        <div className="mt-6 space-y-1 text-center text-white">
          <p>
            <span className="font-bold text-yellow">Free site assessment and quote.</span> Pricing depends on square footage, slab condition and system.
          </p>
          <p className="text-sm text-soft">
            ★ {site.googleRating} Google · {site.license} · DIR {dirLabel} · Licensed &amp; insured · BBB listed
          </p>
        </div>
      </div>
    </section>
  );
}
