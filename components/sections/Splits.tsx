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
  bg: "gray" | "black" | "texture";
  ctaLocation?: string;
};

const bgClass = { gray: "bg-texture-gray", black: "bg-black", texture: "bg-texture" };

/** Dashed-yellow-framed photo + text, alternating sides on desktop; photo first on mobile. */
function Split({ eyebrow, heading, bullets, img, placeholder, imageSide, bg, ctaLocation }: SplitProps) {
  return (
    <section className={bgClass[bg]}>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-14 md:py-20">
        <div className={imageSide === "right" ? "md:order-2" : ""}>
          <div className="frame-dashed">
            <Media img={img} placeholder={placeholder} sizes="(min-width: 768px) 600px, 100vw" aspect="aspect-[4/5] md:aspect-[5/6]" />
          </div>
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.12em] text-yellow">{eyebrow}</p>
          <h2 className="mt-2 font-display text-[1.9rem] leading-[1.08] text-yellow md:text-5xl">{heading}</h2>
          <ul className="mt-7 space-y-4 text-lg text-white">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-yellow" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          {ctaLocation ? <CtaButtons location={ctaLocation} className="mt-9" /> : null}
        </div>
      </div>
    </section>
  );
}

export function OperationsSplit() {
  const s = site.operationsSplit;
  return <Split {...s} img={site.images.operations} placeholder="Crew working in an open facility" imageSide="left" bg="gray" />;
}

export function HeavyTrafficSplit() {
  const s = site.heavyTrafficSplit;
  return (
    <Split
      eyebrow={s.eyebrow}
      heading={s.heading}
      bullets={s.bullets}
      img={site.images.heavyTraffic}
      placeholder="Finished commercial floor in use"
      imageSide="right"
      bg="gray"
      ctaLocation="heavy_traffic"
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
      bg="black"
    />
  );
}
