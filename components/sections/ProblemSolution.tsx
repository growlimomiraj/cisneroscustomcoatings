import { site } from "@/site.config";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

function XIcon() {
  return (
    <svg className="mt-1 h-4 w-4 shrink-0 text-danger" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false">
      <path fillRule="evenodd" d="M4.3 4.3a1 1 0 0 1 1.4 0L10 8.6l4.3-4.3a1 1 0 1 1 1.4 1.4L11.4 10l4.3 4.3a1 1 0 0 1-1.4 1.4L10 11.4l-4.3 4.3a1 1 0 0 1-1.4-1.4L8.6 10 4.3 5.7a1 1 0 0 1 0-1.4z" clipRule="evenodd" />
    </svg>
  );
}

/** Two dark cards side by side: common failures vs what we install. */
export default function ProblemSolution() {
  const ps = site.problemSolution;
  return (
    <section className="bg-black">
      <div className="mx-auto max-w-7xl px-4 py-14 md:py-20">
        <Heading eyebrow={ps.eyebrow} title={ps.heading} />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <div className="border border-line bg-card p-6 md:p-8">
            <span className="inline-block bg-danger px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">The problem</span>
            <h3 className="mt-4 text-2xl font-semibold text-white">Why commercial floors fail early</h3>
            <ul className="mt-5 space-y-3 text-white">
              {ps.problems.map((p) => (
                <li key={p} className="flex items-start gap-3"><XIcon /><span>{p}</span></li>
              ))}
            </ul>
          </div>
          <div className="border-2 border-yellow bg-card p-6 md:p-8">
            <span className="inline-block bg-navy px-3 py-1 text-xs font-bold uppercase tracking-wider text-yellow">What we install</span>
            <h3 className="mt-4 text-2xl font-semibold text-yellow">A system specified to your facility</h3>
            <ul className="mt-5 space-y-3 text-white">
              {ps.solutions.map((s) => (
                <li key={s} className="flex items-start gap-3"><CheckIcon className="mt-1 h-4 w-4 shrink-0 text-yellow" /><span>{s}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
