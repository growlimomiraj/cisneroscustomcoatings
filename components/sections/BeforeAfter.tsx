import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import Heading from "./Heading";

/** Numbered photo cards of real commercial jobs (the reference's "every step" grid). */
export default function BeforeAfter() {
  return (
    <section id="projects" className="bg-texture">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow="Our work" title="Recent Commercial Projects" intro="Real floors installed by our crew." center tone="white" />
        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {site.images.work.map((w, i) => (
            <figure key={w.caption} className="border border-line bg-black">
              <Media img={w.img} placeholder={w.caption} sizes="(min-width: 1024px) 400px, 50vw" />
              <figcaption className="flex items-baseline gap-2 p-4">
                <span className="font-display text-2xl text-yellow">{String(i + 1).padStart(2, "0")}</span>
                <span className="font-bold text-white">{w.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <CtaButtons location="after_projects" />
        </div>
      </div>
    </section>
  );
}
