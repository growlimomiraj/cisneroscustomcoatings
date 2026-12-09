import { site } from "@/site.config";
import Media from "../Media";
import Heading from "./Heading";

/**
 * Horizontal project gallery with prev/next arrows (CSS scroll-snap; arrows use the tiny
 * delegated script in <Tracking />). Swipeable on touch, no autoplay.
 */
export default function Gallery() {
  const g = site.gallery;
  return (
    <section id="gallery" className="bg-texture-gray">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow={g.eyebrow} title={g.heading} center tone="white" />
        <div className="relative mt-10">
          <div id="gallery-track" className="snap-track -mx-4 flex gap-4 overflow-x-auto px-4 pb-2" tabIndex={0} aria-label="Project photos, scroll sideways">
            {g.slides.map((s, i) => (
              <figure key={i} className="frame-dashed w-[80%] shrink-0 bg-black/40 sm:w-[46%] lg:w-[31.5%]">
                <Media img={s.img} placeholder={`Project photo ${i + 1}`} sizes="(min-width: 1024px) 400px, 80vw" />
                <figcaption className="pt-3 text-center font-bold uppercase tracking-wide text-white">{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <button type="button" data-gallery="prev" aria-label="Previous photos" className="absolute left-0 top-[40%] hidden h-12 w-12 -translate-x-1/2 items-center justify-center border-[3px] border-black bg-yellow text-2xl font-bold text-black md:flex">
            ‹
          </button>
          <button type="button" data-gallery="next" aria-label="Next photos" className="absolute right-0 top-[40%] hidden h-12 w-12 translate-x-1/2 items-center justify-center border-[3px] border-black bg-yellow text-2xl font-bold text-black md:flex">
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
