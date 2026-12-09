import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";

/** Full-bleed photo hero: centered yellow display headline, white sub-line, button pair. */
export default function Hero() {
  const img = site.images.hero;
  return (
    <section className="relative overflow-hidden border-b-[6px] border-yellow bg-[#2b2b2b]">
      {img ? (
        <>
          <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} className="object-cover" />
          <div className="absolute inset-0 bg-black/55" aria-hidden="true" />
        </>
      ) : (
        <div className="bg-texture absolute inset-0" aria-hidden="true" />
      )}

      <div className="relative mx-auto flex min-h-[460px] max-w-5xl flex-col items-center justify-center px-4 py-14 text-center md:min-h-[560px] md:py-20">
        <h1 className="font-display text-[2.1rem] leading-[1.08] text-yellow [text-shadow:0_2px_0_#000] md:text-[3.6rem]">
          {site.hero.h1}
        </h1>
        <p className="mt-5 max-w-3xl text-xl font-semibold text-white md:text-[1.7rem] md:leading-snug">{site.hero.sub}</p>
        <CtaButtons location="hero" className="mt-8 md:justify-center" />
      </div>
    </section>
  );
}
