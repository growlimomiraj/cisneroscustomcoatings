import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

export default function Industries() {
  return (
    <section id="industries" className="bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow="Industries" title="Industries We Serve" intro={site.alsoServing} />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.industries.map((ind) => (
            <article key={ind.key} className="border border-line bg-card">
              <Media img={site.images.industries[ind.key]} placeholder={ind.name} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" />
              <div className="p-5">
                <h3 className="text-xl font-bold text-white">{ind.name}</h3>
                <ul className="mt-3 space-y-2 text-sm text-soft">
                  {ind.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-yellow" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <CtaButtons location="after_industries" />
        </div>
      </div>
    </section>
  );
}
