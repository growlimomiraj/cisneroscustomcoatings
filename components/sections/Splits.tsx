import type { ImageAsset } from "@/site.config";
import { site, dirLabel } from "@/site.config";
import CtaButtons from "../CtaButtons";
import Media from "../Media";
import { CheckIcon } from "../icons";
import Heading from "./Heading";

type SplitProps = {
  eyebrow: string;
  heading: string;
  bullets: readonly string[];
  img: ImageAsset;
  placeholder: string;
  imageSide: "left" | "right";
  bg: "white" | "mist";
  /** Small floating label on the photo */
  badge: string;
  ctaLocation?: string;
};

/** Rounded photo on an offset orange block, text with check-circle bullets. */
function Split({ eyebrow, heading, bullets, img, placeholder, imageSide, bg, badge, ctaLocation }: SplitProps) {
  return (
    <section className={bg === "mist" ? "bg-mist" : "bg-white"}>
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-2 md:gap-16 md:py-24">
        <div className={`relative ${imageSide === "right" ? "md:order-2" : ""}`}>
          <div className={`bg-brand absolute -bottom-4 h-2/3 w-2/3 rounded-2xl ${imageSide === "right" ? "-right-4" : "-left-4"}`} aria-hidden="true" />
          <Media img={img} placeholder={placeholder} sizes="(min-width: 768px) 600px, 100vw" aspect="aspect-[4/3]" className="rounded-2xl shadow-lift" />
          <span className="absolute left-4 top-4 rounded-lg bg-white px-3 py-1.5 text-sm font-bold text-ink shadow-card">{badge}</span>
        </div>
        <div>
          <Heading eyebrow={eyebrow} title={heading} />
          <ul className="mt-7 space-y-3.5">
            {bullets.map((b) => (
              <li key={b} className="flex items-start gap-3 text-[17px]">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-soft text-orange-deep">
                  <CheckIcon className="h-4 w-4" />
                </span>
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
  return (
    <Split
      {...s}
      img={site.images.operations}
      placeholder="Finished floor in a working facility"
      imageSide="right"
      bg="white"
      badge="Scheduled around your hours"
      ctaLocation="operations"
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
      bg="mist"
      badge="DIR-registered"
    />
  );
}
