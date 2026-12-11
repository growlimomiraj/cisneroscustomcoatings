import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import QuoteForm from "../QuoteForm";
import { CheckIcon, GoogleIcon, Stars } from "../icons";

/** Split hero: pitch on the left, the 2-step quote card on the right (the page's #quote target). */
export default function Hero() {
  const img = site.images.hero;
  const [lead, rest] = site.hero.h1.split(" — ");
  return (
    <section className="relative overflow-hidden bg-ink">
      {img ? (
        <Image src={img.src} alt={img.alt} fill preload fetchPriority="high" sizes="100vw" quality={70} className="object-cover" />
      ) : null}
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-ink/55" aria-hidden="true" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 md:py-16 lg:grid-cols-[1.15fr_1fr] lg:gap-14 lg:py-20">
        <div className="text-white">
          <p className="inline-flex items-center gap-2 rounded-full border border-orange/50 bg-orange/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-orange md:text-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-orange" aria-hidden="true" />
            {site.hero.eyebrow}
          </p>
          <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.1] md:text-5xl lg:text-[3.25rem]">
            {lead}
            {rest ? <span className="mt-2 block text-xl font-bold leading-snug text-orange md:text-2xl">{rest}</span> : null}
          </h1>
          {site.hero.sub ? <p className="mt-5 max-w-xl text-lg text-white/85">{site.hero.sub}</p> : null}
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {site.hero.bullets.map((b) => (
              <li key={b} className="flex items-center gap-2.5 font-semibold">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange/20 text-orange">
                  <CheckIcon className="h-4 w-4" />
                </span>
                {b}
              </li>
            ))}
          </ul>
          <CtaButtons location="hero" tone="dark" className="mt-8" />
          <p className="mt-6 inline-flex items-center gap-3 rounded-xl bg-white/95 px-4 py-2.5 text-sm text-ink shadow-card">
            <GoogleIcon className="h-6 w-6" />
            <span className="font-heading text-lg font-extrabold">{site.googleRating}</span>
            <Stars />
            <span className="text-muted">Google rating</span>
          </p>
        </div>

        <div id="quote" className="scroll-mt-24 lg:pl-4">
          <QuoteForm idPrefix="q1" location="form_hero" asHeading />
        </div>
      </div>
    </section>
  );
}
