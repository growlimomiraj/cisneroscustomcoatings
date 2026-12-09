import { site } from "@/site.config";

/** Four big-number proof points. */
export default function StatStrip() {
  return (
    <section aria-label="At a glance" className="bg-ink text-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-2 gap-px bg-gray-700 md:grid-cols-4">
        {site.stats.map((s) => (
          <li key={s.big} className="bg-ink px-4 py-6 text-center md:py-8">
            <span className="block text-3xl font-extrabold md:text-4xl">{s.big}</span>
            <span className="mt-1 block text-sm text-gray-200 md:text-base">{s.small}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
