import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";

function Tag({ children }: { children: string }) {
  return (
    <span className="absolute left-2 top-2 z-10 rounded bg-ink px-2 py-0.5 text-xs font-bold uppercase text-white">{children}</span>
  );
}

export default function BeforeAfter() {
  return (
    <section id="before-after" className="mx-auto max-w-6xl px-4 py-12 md:py-16">
      <p className="text-center text-sm font-bold uppercase tracking-wide text-muted">Our work</p>
      <h2 className="mt-1 text-center text-2xl font-extrabold md:text-3xl">Before &amp; After: Commercial Projects</h2>
      <div className="mt-8 grid gap-8 lg:grid-cols-3">
        {site.images.beforeAfter.map((pair, i) => (
          <figure key={i}>
            <div className="grid grid-cols-2 gap-2">
              <div className="relative">
                <Tag>Before</Tag>
                <Media img={pair.before} placeholder={`Before ${i + 1}`} sizes="(min-width: 1024px) 180px, 50vw" />
              </div>
              <div className="relative">
                <Tag>After</Tag>
                <Media img={pair.after} placeholder={`After ${i + 1}`} sizes="(min-width: 1024px) 180px, 50vw" />
              </div>
            </div>
            <figcaption className="mt-2 text-sm font-medium text-muted">{pair.caption}</figcaption>
          </figure>
        ))}
      </div>
      <div className="mt-10 flex justify-center">
        <CtaButtons location="after_before_after" />
      </div>
    </section>
  );
}
