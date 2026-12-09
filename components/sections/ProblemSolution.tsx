import { site } from "@/site.config";
import { CheckIcon } from "../icons";

function XIcon() {
  return (
    <svg className="mt-0.5 h-5 w-5 shrink-0 text-muted" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M4.3 4.3a1 1 0 0 1 1.4 0L10 8.6l4.3-4.3a1 1 0 1 1 1.4 1.4L11.4 10l4.3 4.3a1 1 0 0 1-1.4 1.4L10 11.4l-4.3 4.3a1 1 0 0 1-1.4-1.4L8.6 10 4.3 5.7a1 1 0 0 1 0-1.4z" clipRule="evenodd" />
    </svg>
  );
}

/** Two-column comparison: common failures vs what we install. */
export default function ProblemSolution() {
  const ps = site.problemSolution;
  return (
    <section className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <p className="text-sm font-bold uppercase tracking-wide text-muted">{ps.eyebrow}</p>
      <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">{ps.heading}</h2>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div className="rounded-lg bg-band p-6">
          <h3 className="text-lg font-bold">The problem</h3>
          <ul className="mt-4 space-y-3">
            {ps.problems.map((p) => (
              <li key={p} className="flex items-start gap-2"><XIcon /><span>{p}</span></li>
            ))}
          </ul>
        </div>
        <div className="rounded-lg border-2 border-ink p-6">
          <h3 className="text-lg font-bold">What we install</h3>
          <ul className="mt-4 space-y-3">
            {ps.solutions.map((s) => (
              <li key={s} className="flex items-start gap-2"><CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink" /><span>{s}</span></li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
