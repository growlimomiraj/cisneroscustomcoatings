import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";

/** What drives price: intro + factor cards + button pair. */
export default function Cost() {
  const c = site.cost;
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-muted">{c.eyebrow}</p>
      <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">{c.heading}</h2>
      <p className="mt-3 text-muted">{c.sub}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {c.factors.map((f) => (
          <div key={f.title} className="rounded-lg border border-line p-5">
            <h3 className="text-lg font-bold">{f.title}</h3>
            <p className="mt-1 text-muted">{f.text}</p>
          </div>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <CtaButtons location="pricing" />
      </div>
    </section>
  );
}
