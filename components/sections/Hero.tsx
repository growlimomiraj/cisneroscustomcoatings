import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "../CtaButtons";
import QuoteForm from "../QuoteForm";
import { CheckIcon } from "../icons";

export default function Hero() {
  const img = site.images.hero;
  return (
    <section className="relative bg-ink text-white">
      {img ? (
        <>
          <Image
            src={img.src}
            alt={img.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            quality={70}
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/65" aria-hidden="true" />
        </>
      ) : null}

      <div className="relative mx-auto grid max-w-6xl gap-8 px-4 py-10 md:grid-cols-[1fr_420px] md:items-center md:py-16">
        <div>
          <h1 className="text-[1.75rem] font-bold leading-tight md:text-5xl">{site.hero.h1}</h1>
          <p className="mt-4 text-lg text-gray-100">{site.hero.sub}</p>
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {site.hero.bullets.map((b) => (
              <li key={b} className="flex items-start gap-2">
                <CheckIcon className="mt-0.5 h-5 w-5 shrink-0 text-white" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <CtaButtons location="hero" tone="dark" className="mt-8" />
        </div>

        <div id="quote" className="scroll-mt-4 rounded-lg bg-white p-5 text-ink md:p-6">
          <h2 className="text-xl font-bold">Free Site Assessment &amp; Quote</h2>
          <p className="mb-4 mt-1 text-sm text-muted">Tell us about your facility. We&apos;ll follow up about your project.</p>
          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
