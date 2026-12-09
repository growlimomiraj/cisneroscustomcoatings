import { site } from "@/site.config";

/** Black reviews section: big title, rating summary, dark review cards with initial avatars. */
export default function Testimonials() {
  return (
    <section id="reviews" className="bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <div className="text-center">
          <h2 className="font-display text-[2.4rem] leading-none text-yellow md:text-6xl">Reviews</h2>
          <p className="mt-3 font-display text-xl uppercase text-white md:text-2xl">What our clients say</p>
          <p className="mt-6 inline-flex items-center gap-2 border border-line px-4 py-2 text-white">
            <span aria-hidden="true" className="text-yellow">★★★★★</span>
            <span className="font-bold">{site.googleRating}</span>
            <span className="text-soft">on Google</span>
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.testimonials.map((t, i) => (
            <figure key={i} className="flex flex-col border-2 border-dashed border-line bg-card p-6">
              <span aria-hidden="true" className="text-yellow">★★★★★</span>
              <blockquote className="mt-3 flex-1 text-white">&ldquo;{t.quote}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3 text-sm">
                <span aria-hidden="true" className="flex h-10 w-10 items-center justify-center rounded-full bg-yellow font-bold text-black">?</span>
                <span>
                  <span className="block font-bold text-white">{t.name}</span>
                  <span className="text-soft">{t.role} · {t.facility}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
        {site.googleReviewsUrl ? (
          <p className="mt-8 text-center">
            <a href={site.googleReviewsUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-yellow underline">
              Read our Google reviews →
            </a>
          </p>
        ) : null}
      </div>
    </section>
  );
}
