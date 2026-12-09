import { site } from "@/site.config";

/** Numbered step cards + a full-width callout line. */
export default function Process() {
  return (
    <section id="process" className="bg-band">
      <div className="mx-auto max-w-6xl px-4 py-12 md:py-16">
        <p className="text-center text-sm font-bold uppercase tracking-wide text-muted">How it works</p>
        <h2 className="mt-1 text-center text-2xl font-extrabold md:text-3xl">From Site Assessment to Finished Floor</h2>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {site.process.map((s, i) => (
            <li key={s.title} className="rounded-lg border border-line bg-white p-5">
              <span className="text-3xl font-extrabold text-ink">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-2 text-lg font-bold">{s.title}</h3>
              <p className="mt-1 text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 rounded-lg bg-ink px-4 py-4 text-center font-bold uppercase tracking-wide text-white">
          {site.processBanner}
        </p>
      </div>
    </section>
  );
}
