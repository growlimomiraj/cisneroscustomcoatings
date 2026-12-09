import { site, dirLabel } from "@/site.config";
import QuoteForm from "../QuoteForm";

type Props = { variant: "top" | "closing" };

/** Full-width form band. "top" sits right under the hero and is the #quote target. */
export default function QuoteBand({ variant }: Props) {
  const top = variant === "top";
  return (
    <section
      id={top ? "quote" : "quote-closing"}
      className={`scroll-mt-2 ${top ? "border-b border-line bg-band" : "bg-ink text-white"}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-10 md:py-12">
        <h2 className="text-center text-2xl font-extrabold md:text-3xl">
          {top ? site.quoteBand.heading : site.quoteBand.closingHeading}
        </h2>
        <p className={`mx-auto mt-2 max-w-2xl text-center ${top ? "text-muted" : "text-gray-200"}`}>
          {top ? site.quoteBand.sub : site.quoteBand.closingSub}
        </p>
        <div className="mt-6">
          <QuoteForm idPrefix={top ? "q1" : "q2"} location={top ? "form_top" : "form_closing"} tone={top ? "light" : "dark"} />
        </div>
        <p className={`mt-4 text-center text-sm font-semibold ${top ? "text-ink" : "text-gray-200"}`}>
          {site.googleRating}★ Google · {site.license} · DIR {dirLabel} · Licensed &amp; insured · BBB listed
        </p>
      </div>
    </section>
  );
}
