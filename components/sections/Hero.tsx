import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import { CheckIcon } from "../icons";

/** Full-bleed photo hero, centered headline + button pair (form sits in the band directly below). */
export default function Hero() {
  const img = site.images.hero;
  return (
    <section className="relative bg-ink text-white">
      {img ? (
        <>
          <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} className="object-cover" />
          <div className="absolute inset-0 bg-black/65" aria-hidden="true" />
        </>
      ) : null}

      <div className="relative mx-auto flex max-w-5xl flex-col items-center px-4 py-14 text-center md:py-24">
        <h1 className="text-[1.75rem] font-extrabold leading-tight md:text-5xl">{site.hero.h1}</h1>
        <p className="mt-4 max-w-2xl text-lg text-gray-100 md:text-xl">{site.hero.sub}</p>
        <ul className="mt-6 flex flex-col items-start gap-2 text-left sm:flex-row sm:flex-wrap sm:justify-center sm:gap-x-6">
          {site.hero.bullets.map((b) => (
            <li key={b} className="flex items-center gap-2">
              <CheckIcon className="h-5 w-5 shrink-0 text-white" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
        <CtaButtons location="hero" tone="dark" className="mt-8 md:justify-center" />
      </div>
    </section>
  );
}
