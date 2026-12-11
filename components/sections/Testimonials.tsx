import { site } from "@/site.config";
import { GoogleIcon, Stars } from "../icons";
import Heading from "./Heading";

/** Google rating summary card + review cards (placeholders until real reviews are supplied). */
export default function Testimonials() {
  return (
    <section id="reviews" className="scroll-mt-20 bg-cloud">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_2fr] lg:items-start">
          <div>
            <Heading eyebrow="Reviews" title="What Our Clients Say" />
            <div className="mt-8 rounded-2xl bg-white p-6 shadow-card">
              <div className="flex items-center gap-3">
                <GoogleIcon className="h-8 w-8" />
                <span className="font-heading text-4xl font-extrabold text-ink">{site.googleRating}</span>
              </div>
              <div className="mt-2">
                <Stars className="h-5 w-5" />
              </div>
              <p className="mt-2 text-sm text-muted">Average Google rating</p>
              {site.googleReviewsUrl ? (
                <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block font-semibold text-orange-deep underline">
                  Read our Google reviews
                </a>
              ) : null}
            </div>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {site.testimonials.map((t, i) => (
              <figure key={i} className="flex flex-col rounded-2xl bg-white p-6 shadow-card">
                <div className="flex items-center justify-between">
                  <Stars />
                  <GoogleIcon className="h-5 w-5" />
                </div>
                <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-body">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4 text-sm">
                  <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-ink font-bold text-orange">{t.name.charAt(0).toUpperCase()}</span>
                  <span>
                    <span className="block font-bold text-ink">{t.name}</span>
                    <span className="text-muted">{t.role} · {t.facility}</span>
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
