import { site } from "@/site.config";

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p className="text-center text-sm font-bold uppercase tracking-wide text-muted">Reviews</p>
        <h2 className="mt-1 text-center text-2xl font-extrabold md:text-3xl">What Clients Say</h2>
        <p className="mt-3 text-center text-lg font-bold">
          <span aria-hidden="true">★★★★★</span> {site.googleRating} on Google
        </p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {site.testimonials.map((t, i) => (
            <figure key={i} className="rounded-lg border-2 border-dashed border-line bg-white p-5">
              <blockquote className="text-ink">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="block font-bold">{t.name}</span>
                <span className="text-muted">{t.role} · {t.facility}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        {site.googleReviewsUrl ? (
          <p className="mt-6 text-center">
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-accent underline">
              Read our Google reviews
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
