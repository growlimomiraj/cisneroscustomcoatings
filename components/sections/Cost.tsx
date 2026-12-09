import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import { LayersIcon, RulerIcon, ShieldIcon } from "../icons";
import Heading from "./Heading";

const icons = [<RulerIcon key="r" />, <ShieldIcon key="s" />, <LayersIcon key="l" />];

/** Pricing factors as numbered icon cards with an orange top rule. */
export default function Cost() {
  const c = site.cost;
  return (
    <section id="pricing" className="scroll-mt-20 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 md:py-24">
        <Heading eyebrow={c.eyebrow} title={c.heading} intro={c.sub} center />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {c.factors.map((f, i) => (
            <div key={f.title} className="rounded-2xl border border-line border-t-4 border-t-orange bg-white p-7 shadow-card">
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-soft text-orange-deep">{icons[i % icons.length]}</span>
                <span aria-hidden="true" className="font-heading text-4xl font-extrabold text-[#838c9b]">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-xl font-bold text-ink">{f.title}</h3>
              <p className="mt-2 text-muted">{f.text}</p>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center gap-3">
          <CtaButtons location="pricing" />
          <p className="text-sm text-muted">Free site assessment · written quote</p>
        </div>
      </div>
    </section>
  );
}
