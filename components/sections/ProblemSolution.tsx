import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import { CheckIcon, XIcon } from "../icons";
import Heading from "./Heading";

/** Side-by-side comparison table: common failure vs what we install, row by row. */
export default function ProblemSolution() {
  const ps = site.problemSolution;
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <Heading eyebrow={ps.eyebrow} title={ps.heading} center />
        <div className="mt-10 overflow-hidden rounded-2xl border border-line shadow-card md:mt-12">
          <div className="hidden grid-cols-2 bg-ink font-bold uppercase tracking-wider text-white md:grid">
            <p className="px-6 py-4">The common problem</p>
            <p className="border-l border-white/10 bg-orange-dark px-6 py-4">What we install</p>
          </div>
          <ul>
            {ps.problems.map((p, i) => (
              <li key={p} className={`grid md:grid-cols-2 ${i % 2 === 1 ? "bg-cloud" : "bg-white"}`}>
                <p className="flex items-start gap-3 px-5 pb-2 pt-4 text-[15px] text-muted md:px-6 md:py-4">
                  <XIcon className="mt-1 h-4 w-4 shrink-0 text-danger" />
                  <span>{p}</span>
                </p>
                <p className="flex items-start gap-3 px-5 pb-4 pt-1 text-[15px] font-semibold text-ink md:border-l md:border-line md:px-6 md:py-4">
                  <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-orange-deep" />
                  <span>{ps.solutions[i]}</span>
                </p>
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-10 flex justify-center">
          <CtaButtons location="after_comparison" />
        </div>
      </div>
    </section>
  );
}
