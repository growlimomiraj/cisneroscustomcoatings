import { site } from "@/site.config";
import Media from "../Media";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

/** White rounded cards on a light section: photo, numbered label, name, line, bullets. */
export default function Services() {
  return (
    <section id="services" className="scroll-mt-20 bg-cloud">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <Heading eyebrow="What we install" title="Three Commercial Flooring Systems" intro="Every facility is hard on a floor in its own way. We match the system to yours." />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {site.services.map((s, i) => (
            <article key={s.key} className="flex flex-col overflow-hidden rounded-2xl bg-white shadow-card">
              <div className="relative">
                <Media img={site.images.services[s.key]} placeholder={s.name} sizes="(min-width: 768px) 400px, 100vw" aspect="aspect-[16/11]" />
                <span className="absolute left-4 top-4 rounded-full bg-ink/85 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  System {i + 1}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-extrabold text-ink">{s.name}</h3>
                <p className="mt-1.5 text-muted">{s.line}</p>
                <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex items-start gap-2.5 text-[15px]">
                      <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-orange-deep" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
