import { site } from "@/site.config";

/** Yellow gradient strip: four two-line display stats with a short line under each. */
export default function StatStrip() {
  return (
    <section aria-label="At a glance" className="bg-yellow-grad border-y-[3px] border-black text-black">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {site.stats.map((s, i) => (
          <li key={s.top} className={`px-4 py-7 text-center md:py-9 ${i % 2 === 1 ? "border-l-2 border-black/25" : ""} ${i === 2 ? "md:border-l-2 md:border-black/25" : ""} ${i > 1 ? "border-t-2 border-black/25 md:border-t-0" : ""}`}>
            <span className="block font-display text-3xl uppercase leading-none md:text-[2.6rem]">
              {s.top}
              {"star" in s ? <span className="font-sans">★</span> : null}
            </span>
            <span className="block font-display text-3xl uppercase leading-none md:text-[2.6rem]">{s.bottom}</span>
            <span className="mx-auto mt-3 block max-w-[16rem] text-sm font-medium md:text-base">{s.small}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
