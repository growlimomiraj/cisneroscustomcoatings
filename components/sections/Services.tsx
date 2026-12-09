import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

/** Dark image cards: photo, title, one line, bullets, link. */
export default function Services() {
  return (
    <section id="services" className="bg-texture">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow="Services" title="Our 3 Commercial Flooring Services" intro="Every facility is hard on a floor in its own way. Pick the system that fits yours." />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {site.services.map((s) => (
            <article key={s.key} className="flex flex-col border border-line bg-black">
              <Media img={site.images.services[s.key]} placeholder={s.name} sizes="(min-width: 768px) 400px, 100vw" />
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-2xl font-bold text-white">{s.name}</h3>
                <p className="mt-1 text-soft">{s.line}</p>
                <ul className="mt-4 space-y-2 text-white">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-yellow" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 flex justify-center">
          <CtaButtons location="after_services" />
        </div>
      </div>
    </section>
  );
}
