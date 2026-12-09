import { site } from "@/site.config";
import Media from "../Media";
import { ArrowIcon } from "../icons";
import Heading from "./Heading";

/**
 * Horizontal project slider (CSS scroll-snap; arrows use the delegated script in <Tracking />).
 * Swipeable on touch, no autoplay.
 */
export default function Gallery() {
  const g = site.gallery;
  const arrow = "flex h-12 w-12 items-center justify-center rounded-full border border-white/25 text-white hover:bg-orange hover:text-ink hover:border-orange";
  return (
    <section id="gallery" className="bg-lines">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <div className="flex items-end justify-between gap-6">
          <Heading eyebrow={g.eyebrow} title={g.heading} tone="dark" />
          <div className="hidden shrink-0 gap-3 md:flex">
            <button type="button" data-gallery="prev" aria-label="Previous photos" className={arrow}>
              <ArrowIcon dir="left" />
            </button>
            <button type="button" data-gallery="next" aria-label="Next photos" className={arrow}>
              <ArrowIcon />
            </button>
          </div>
        </div>
        <div id="gallery-track" className="snap-track -mx-4 mt-10 flex gap-5 overflow-x-auto px-4 pb-2" tabIndex={0} aria-label="Project photos, scroll sideways">
          {g.slides.map((s, i) => (
            <figure key={i} className="w-[82%] shrink-0 sm:w-[46%] lg:w-[31.5%]">
              <Media img={s.img} placeholder={`Project photo ${i + 1}`} sizes="(min-width: 1024px) 400px, 82vw" aspect="aspect-[4/5]" className="rounded-2xl" />
              <figcaption className="mt-3 font-heading font-bold text-white">{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
