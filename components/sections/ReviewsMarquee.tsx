import { site } from "@/site.config";
import { GoogleIcon, Stars } from "../icons";

/** Fast horizontally scrolling Google reviews strip placed directly below the stats bar. */
export default function ReviewsMarquee() {
  const reviews = site.googleReviews;

  return (
    <section
      aria-label="Google customer reviews"
      className="border-b border-line bg-mist py-6 md:py-8"
    >
      <div className="mx-auto mb-5 flex flex-wrap items-center justify-between gap-3 px-4 max-w-7xl">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-ink shadow-sm border border-line">
            <GoogleIcon className="h-4 w-4" />
            <span>{site.googleRating}</span>
            <Stars className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-medium text-muted">
            Based on {site.googleReviewCount} Google reviews
          </span>
        </div>

        {site.googleReviewsUrl ? (
          <a
            href={site.googleReviewsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold text-orange-deep hover:underline"
          >
            Read all reviews on Google &rarr;
          </a>
        ) : null}
      </div>

      <div className="relative overflow-hidden">
        {/* Soft edge fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-mist to-transparent md:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-mist to-transparent md:w-20"
        />

        <div className="reviews-marquee-track py-1">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              aria-hidden={dup === 1 || undefined}
              className="flex shrink-0 items-stretch"
            >
              {reviews.map((r, i) => (
                <a
                  key={`${dup}-${i}`}
                  href={site.googleReviewsUrl || "#reviews"}
                  target={site.googleReviewsUrl ? "_blank" : undefined}
                  rel={site.googleReviewsUrl ? "noopener noreferrer" : undefined}
                  tabIndex={dup === 1 ? -1 : undefined}
                  className="mr-4 flex w-[300px] shrink-0 flex-col justify-between rounded-2xl border border-line bg-white p-5 shadow-card transition-shadow hover:shadow-lift sm:w-[340px]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <Stars className="h-4 w-4" />
                      <GoogleIcon className="h-4 w-4" />
                    </div>
                    <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-body">
                      &ldquo;{r.quote}&rdquo;
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-3 border-t border-line pt-3">
                    <span
                      aria-hidden="true"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ink text-xs font-bold text-orange"
                    >
                      {r.name.charAt(0).toUpperCase()}
                    </span>
                    <div className="min-w-0">
                      <span className="block truncate text-sm font-bold text-ink">
                        {r.name}
                      </span>
                      <span className="block text-xs text-muted">
                        Google Review &middot; {r.time}
                      </span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
