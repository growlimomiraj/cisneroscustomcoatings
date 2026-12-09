import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import Heading from "./Heading";

/** Project mosaic: one large featured job + five smaller ones, captions over the photo. */
export default function BeforeAfter() {
  // Featured tile spans 2×2; four tiles fill the rest of the mosaic
  const [featured, ...others] = site.images.work;
  const rest = others.slice(0, 4);
  return (
    <section id="projects" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <Heading eyebrow="Our work" title="Recent Commercial Projects" intro="Real floors installed by our crew." />
        <div className="mt-12 grid gap-4 md:grid-cols-4 md:grid-rows-2">
          <figure className="relative overflow-hidden rounded-2xl md:col-span-2 md:row-span-2">
            <Media img={featured.img} placeholder={featured.caption} sizes="(min-width: 768px) 640px, 100vw" aspect="aspect-[4/3] md:aspect-auto md:h-full" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-5 pt-12">
              <span className="rounded-full bg-orange px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-ink">Featured</span>
              <span className="mt-2 block font-heading text-xl font-bold text-white">{featured.caption}</span>
            </figcaption>
          </figure>
          {rest.map((w) => (
            <figure key={w.caption} className="relative overflow-hidden rounded-2xl">
              <Media img={w.img} placeholder={w.caption} sizes="(min-width: 768px) 320px, 100vw" aspect="aspect-[4/3]" />
              <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/90 to-transparent p-4 pt-10 font-heading text-sm font-bold text-white">
                {w.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <CtaButtons location="after_projects" />
        </div>
      </div>
    </section>
  );
}
