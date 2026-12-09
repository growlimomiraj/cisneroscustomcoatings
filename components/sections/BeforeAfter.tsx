import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import Heading from "./Heading";

/** Numbered photo cards — the reference's "every step" grid, used for our before/after pairs. */
export default function BeforeAfter() {
  const cards = site.images.beforeAfter.flatMap((pair, i) => [
    { img: pair.before, label: "Before", caption: pair.caption, n: i * 2 + 1, key: `b${i}` },
    { img: pair.after, label: "After", caption: pair.caption, n: i * 2 + 2, key: `a${i}` },
  ]);
  return (
    <section id="before-after" className="bg-texture">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow="Our work" title="Before & After: Commercial Projects" intro="Real floors, start to finish." center tone="white" />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {cards.map((c) => (
            <figure key={c.key} className="border border-line bg-black">
              <Media img={c.img} placeholder={`${c.label} ${Math.ceil(c.n / 2)}`} sizes="(min-width: 1024px) 400px, 50vw" />
              <figcaption className="p-4">
                <span className="font-display text-2xl text-yellow">{String(c.n).padStart(2, "0")}</span>
                <span className="ml-2 font-bold uppercase text-white">{c.label}</span>
                <span className="mt-1 block text-sm text-soft">{c.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <CtaButtons location="after_before_after" />
        </div>
      </div>
    </section>
  );
}
