import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-muted">Services</p>
      <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">Our 3 Commercial Flooring Services</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {site.services.map((s) => (
          <article key={s.key} className="overflow-hidden rounded-lg border border-line">
            <Media img={site.images.services[s.key]} placeholder={s.name} sizes="(min-width: 768px) 360px, 100vw" />
            <div className="p-5">
              <h3 className="text-xl font-bold">{s.name}</h3>
              <p className="mt-1 text-muted">{s.line}</p>
              <ul className="mt-4 space-y-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2">
                    <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <CtaButtons location="after_services" />
      </div>
    </section>
  );
}
