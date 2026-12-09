import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Heading from "./Heading";

/** "What does it cost" intro + dark factor cards + button pair. */
export default function Cost() {
  const c = site.cost;
  return (
    <section id="pricing" className="bg-texture">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow={c.eyebrow} title={c.heading} intro={c.sub} />
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {c.factors.map((f) => (
            <div key={f.title} className="border border-line bg-black/70 p-6">
              <h3 className="text-xl font-bold text-yellow">{f.title}</h3>
              <p className="mt-2 text-soft">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-3">
          <CtaButtons location="pricing" />
          <p className="text-sm text-soft">Free site assessment · detailed quote</p>
        </div>
      </div>
    </section>
  );
}
