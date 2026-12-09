import { site, dirLabel } from "@/site.config";
import Media from "../Media";
import { BuildingIcon, ClockIcon, DropIcon, LayersIcon, ShieldIcon, StarIcon } from "../icons";
import Heading from "./Heading";

const icons = [<ShieldIcon key="s" />, <BuildingIcon key="b" />, <LayersIcon key="l" />, <DropIcon key="d" />, <ClockIcon key="c" />, <StarIcon key="st" className="h-6 w-6" />];

/** Reason cards with icons + a photo with a floating experience card. */
export default function WhyChoose() {
  const items: { title: string; text: string }[] = site.whyChoose.map((w, i) => (i === 0 ? { ...w, text: `${w.text} DIR ${dirLabel}.` } : w));
  if (site.commercialWarranty) items.push({ title: "Commercial Warranty", text: site.commercialWarranty });
  return (
    <section id="why" className="bg-white">
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <Heading eyebrow="Why facility managers choose us" title={`Why ${site.businessName}`} />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {items.map((w, i) => (
              <div key={w.title} className="rounded-2xl border border-line bg-white p-5 transition-shadow hover:shadow-card">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-ink text-orange">{icons[i % icons.length]}</span>
                <h3 className="mt-4 text-lg font-bold text-ink">{w.title}</h3>
                <p className="mt-1 text-[15px] text-muted">{w.text}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mb-6 lg:sticky lg:top-28">
          <Media img={site.images.heavyTraffic} placeholder="Finished commercial floor" sizes="(min-width: 1024px) 520px, 100vw" aspect="aspect-[4/5]" className="rounded-2xl shadow-lift" />
          <div className="absolute -bottom-6 left-6 right-6 grid grid-cols-2 divide-x divide-line rounded-2xl bg-white p-5 text-center shadow-lift">
            <p>
              <span className="block font-heading text-3xl font-extrabold text-ink">{site.yearsInBusiness}</span>
              <span className="text-sm text-muted">Years in business</span>
            </p>
            <p>
              <span className="block font-heading text-3xl font-extrabold text-ink">{site.projects}</span>
              <span className="text-sm text-muted">Projects completed</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
