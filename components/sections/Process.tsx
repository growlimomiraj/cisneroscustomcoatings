import { site } from "@/site.config";
import Heading from "./Heading";

/** Numbered dark step cards + yellow callout bar. */
export default function Process() {
  return (
    <section id="process" className="bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow="How we do it" title="From Site Assessment to Finished Floor" center tone="white" />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.map((s, i) => (
            <li key={s.title} className="border border-line bg-card p-6">
              <span className="font-display text-4xl text-yellow">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 text-xl font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-soft">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="bg-yellow-grad mt-10 border-[3px] border-black px-4 py-6 text-center font-display text-xl uppercase leading-tight text-black md:text-3xl">
          {site.processBanner}
        </p>
      </div>
    </section>
  );
}
