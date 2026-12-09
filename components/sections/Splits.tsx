import type { ImageAsset } from "@/site.config";
import { site, dirLabel } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";

type SplitProps = {
  eyebrow: string;
  heading: string;
  bullets: readonly string[];
  img: ImageAsset;
  placeholder: string;
  imageSide: "left" | "right";
  band?: boolean;
  ctaLocation?: string;
};

/** Photo + text, alternating sides on desktop; photo first on mobile. */
function Split({ eyebrow, heading, bullets, img, placeholder, imageSide, band = false, ctaLocation }: SplitProps) {
  return (
    <section className={band ? "bg-band" : ""}>
      <div className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-12 md:grid-cols-2 md:gap-12 md:py-16">
        <div className={imageSide === "right" ? "md:order-2" : ""}>
          <Media img={img} placeholder={placeholder} sizes="(min-width: 768px) 560px, 100vw" className="rounded-lg" />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-wide text-muted">{eyebrow}</p>
          <h2 className="mt-1 text-2xl font-extrabold md:text-3xl">{heading}</h2>
          <ul className="mt-6 space-y-3">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          {ctaLocation ? <CtaButtons location={ctaLocation} className="mt-8" /> : null}
        </div>
      </div>
    </section>
  );
}

export function OperationsSplit() {
  const s = site.operationsSplit;
  return <Split {...s} img={site.images.operations} placeholder="Crew working in an open facility" imageSide="left" />;
}

export function HeavyTrafficSplit() {
  const s = site.heavyTrafficSplit;
  const bullets = [
    `${site.why[0]} (${dirLabel})`,
    ...site.why.slice(1),
    ...(site.commercialWarranty ? [`Commercial warranty: ${site.commercialWarranty}`] : []),
  ];
  return (
    <Split
      eyebrow={s.eyebrow}
      heading={s.heading}
      bullets={bullets}
      img={site.images.heavyTraffic}
      placeholder="Finished commercial floor in use"
      imageSide="right"
      band
      ctaLocation="why_split"
    />
  );
}

export function PublicWorksSplit() {
  const s = site.publicWorksSplit;
  const bullets = [`${s.bullets[0]} (${dirLabel})`, ...s.bullets.slice(1)];
  return (
    <Split
      eyebrow={s.eyebrow}
      heading={s.heading}
      bullets={bullets}
      img={site.images.publicWorks}
      placeholder="Finished school floor"
      imageSide="left"
    />
  );
}
