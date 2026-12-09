import { site } from "@/site.config";
import { BuildingIcon, ClockIcon, ShieldIcon, StarIcon } from "../icons";

const icons = {
  building: <BuildingIcon />,
  clock: <ClockIcon />,
  star: <StarIcon className="h-6 w-6" />,
  shield: <ShieldIcon />,
};

/** White stats bar directly under the hero. */
export default function StatStrip() {
  return (
    <section aria-label="At a glance" className="border-b border-line bg-white">
      <ul className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
        {site.stats.map((s, i) => (
          <li
            key={s.label}
            className={`flex items-center gap-4 px-4 py-6 md:px-6 md:py-8 ${i % 2 === 1 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-soft text-orange-deep">{icons[s.icon]}</span>
            <span>
              <span className="block font-heading text-2xl font-extrabold leading-none text-ink md:text-3xl">{s.value}</span>
              <span className="mt-1 block text-sm leading-snug text-muted">{s.label}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
