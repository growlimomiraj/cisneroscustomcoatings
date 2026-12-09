import { site } from "@/site.config";
import Heading from "./Heading";

/** Connected timeline on a charcoal section, with a pill callout. */
export default function Process() {
  return (
    <section id="process" className="bg-lines scroll-mt-20">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <Heading eyebrow="How it works" title="From Site Assessment to Finished Floor" center tone="dark" />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span className="absolute left-[10%] right-[10%] top-7 hidden h-0.5 bg-gradient-to-r from-orange/20 via-orange to-orange/20 md:block" aria-hidden="true" />
          {site.process.map((s, i) => (
            <li key={s.title} className="relative flex gap-4 md:block md:text-center">
              <span className="bg-brand relative z-10 flex h-14 w-14 shrink-0 items-center justify-center rounded-full font-heading text-xl font-extrabold text-white ring-8 ring-ink md:mx-auto">
                {i + 1}
              </span>
              <div className="md:mt-5">
                <h3 className="text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-1.5 text-white/75">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="mx-auto mt-14 w-fit rounded-full border border-orange/40 bg-orange/10 px-6 py-3 text-center font-heading font-bold text-orange">
          {site.processBanner}
        </p>
      </div>
    </section>
  );
}
