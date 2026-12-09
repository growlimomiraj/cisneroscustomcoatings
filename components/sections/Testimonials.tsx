import { site } from "@/site.config";

export default function Testimonials() {
  return (
    <section id="reviews" className="bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold md:text-3xl">What Clients Say</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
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
