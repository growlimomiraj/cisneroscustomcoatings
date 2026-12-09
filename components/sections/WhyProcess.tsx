import { site, dirLabel } from "@/site.config";
import { CheckIcon } from "../icons";

export function Why() {
  const items = [
    `${site.why[0]} (${dirLabel})`,
    ...site.why.slice(1),
    ...(site.commercialWarranty ? [`Commercial warranty: ${site.commercialWarranty}`] : []),
  ];
  return (
    <section id="why" className="bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <h2 className="text-2xl font-bold md:text-3xl">Why Facility Managers Choose Us</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-2">
          {items.map((t) => (
            <li key={t} className="flex items-start gap-3 rounded-lg border border-line bg-white p-4">
              <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
              <span className="font-medium">{t}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <h2 className="text-2xl font-bold md:text-3xl">How It Works</h2>
      <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {site.process.map((s, i) => (
          <li key={s.title} className="rounded-lg border border-line p-5">
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-ink text-sm font-bold text-white">{i + 1}</span>
            <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
            <p className="mt-1 text-muted">{s.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
