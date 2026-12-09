import Image from "next/image";
import { site, dirLabel } from "@/site.config";
import { CheckIcon } from "../icons";

/** Yellow section with an accordion of reasons (native <details>, first one open) + brand panel. */
export default function WhyChoose() {
  const items: { title: string; text: string }[] = site.whyChoose.map((w, i) => (i === 0 ? { ...w, text: `${w.text} DIR ${dirLabel}.` } : w));
  if (site.commercialWarranty) items.push({ title: "Commercial Warranty", text: site.commercialWarranty });
  return (
    <section id="why" className="bg-yellow-grad border-y-[3px] border-black">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-[1.4fr_1fr] md:py-20">
        <div>
          <h2 className="font-display text-[2.2rem] leading-none text-black md:text-6xl">Why Choose Us</h2>
          <p className="mt-3 text-xl font-bold text-black">What every {site.businessName} project includes</p>
          <div className="mt-6 space-y-2">
            {items.map((w, i) => (
              <details key={w.title} name="why" open={i === 0} className="group border-2 border-black bg-slate">
                <summary className="flex min-h-14 items-center gap-3 px-4 font-display text-lg uppercase text-white md:text-xl">
                  <CheckIcon className="h-5 w-5 shrink-0 text-yellow" />
                  {w.title}
                </summary>
                <p className="bg-navy px-4 py-4 text-white">{w.text}</p>
              </details>
            ))}
          </div>
        </div>
        <div className="flex aspect-square items-center justify-center border-[3px] border-black bg-black p-8 text-center">
          {site.logo ? (
            <Image src={site.logo.src} alt={site.businessName} width={site.logo.width} height={site.logo.height} sizes="(min-width: 768px) 420px, 90vw" quality={75} className="h-auto w-full" />
          ) : (
            <span className="font-display uppercase leading-[0.95]">
              <span className="block text-5xl text-yellow md:text-6xl">Cisneros</span>
              <span className="mt-2 block text-lg text-white md:text-xl">Decorative Concrete</span>
              <span className="mt-6 block text-sm text-soft">Logo needed</span>
            </span>
          )}
        </div>
      </div>
    </section>
  );
}
