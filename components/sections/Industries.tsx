import { site } from "@/site.config";
import Media from "../Media";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

/** Photo tiles with the industry name over a gradient, bullets in the card body. */
export default function Industries() {
  return (
    <section id="industries" className="scroll-mt-20 bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <Heading eyebrow="Who we work for" title="Industries We Serve" intro={site.alsoServing} />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.industries.map((ind) => (
            <article key={ind.key} className="group overflow-hidden rounded-2xl bg-white shadow-card">
              <div className="relative">
                <Media img={site.images.industries[ind.key]} placeholder={ind.name} sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw" aspect="aspect-[4/3]" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" aria-hidden="true" />
                <h3 className="absolute inset-x-0 bottom-0 p-4 text-lg font-extrabold leading-tight text-white">{ind.name}</h3>
              </div>
              <ul className="space-y-2 p-5 text-sm">
                {ind.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-orange-deep" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
