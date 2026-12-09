import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";

export default function Industries() {
  return (
    <section id="industries" className="bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p className="text-sm font-bold uppercase tracking-wide text-muted">Industries</p>
        <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Industries We Serve</h2>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {site.industries.map((ind) => (
            <article key={ind.key} className="overflow-hidden rounded-lg border border-line bg-white">
              <Media img={site.images.industries[ind.key]} placeholder={ind.name} sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" />
              <div className="p-5">
                <h3 className="text-lg font-bold">{ind.name}</h3>
                <ul className="mt-3 space-y-2 text-sm">
                  {ind.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-ink" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center font-medium">{site.alsoServing}</p>
        <div className="mt-8 flex justify-center">
          <CtaButtons location="after_industries" />
        </div>
      </div>
    </section>
  );
}
