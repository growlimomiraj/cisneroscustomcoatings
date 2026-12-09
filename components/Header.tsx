import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "./CtaButtons";
import { PhoneIcon } from "./icons";

function Logo({ className = "" }: { className?: string }) {
  if (site.logo) {
    return (
      <Image
        src={site.logo.src}
        alt={site.businessName}
        width={site.logo.width}
        height={site.logo.height}
        sizes="(min-width: 768px) 240px, 180px"
        quality={75}
        loading="eager"
        className={`h-[38px] w-auto md:h-[52px] ${className}`}
      />
    );
  }
  // Text logo until the client's logo file is added
  return (
    <span className={`flex flex-col font-display uppercase leading-[0.95] ${className}`}>
      <span className="text-2xl text-yellow md:text-[1.75rem]">Cisneros</span>{" "}
      <span className="text-[0.7rem] tracking-wide text-white md:text-xs">Decorative Concrete</span>
    </span>
  );
}

/** Sticky two-tier header: yellow utility bar + black nav bar, logo spanning both (desktop). */
export default function Header() {
  return (
    <header className="sticky top-0 z-40">
      {/* Desktop */}
      <div className="hidden md:block">
        <div className="relative">
          <a href={site.route} className="absolute left-0 top-0 z-10 flex h-[132px] items-center border-r-[3px] border-b-[3px] border-black bg-black px-6">
            <Logo />
          </a>
          <div className="bg-yellow-grad">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-end gap-6 pl-[300px] pr-4">
              <p className="font-display text-lg uppercase text-black lg:text-xl">{site.topTagline}</p>
              <CtaButtons location="header" compact />
            </div>
          </div>
          <nav aria-label="Page sections" className="border-b-[3px] border-yellow bg-black">
            <ul className="mx-auto flex h-[68px] max-w-7xl items-center justify-end gap-1 pl-[300px] pr-4">
              {site.nav.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="px-3 py-2 text-base font-semibold uppercase text-yellow hover:bg-yellow hover:text-black lg:text-lg">
                    {n.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Mobile */}
      <div className="md:hidden">
        <div className="flex h-10 bg-yellow-grad">
          <a
            href={site.phoneHref}
            data-track="phone_click"
            data-location="header_mobile"
            aria-label={`Call Now ${site.phoneDisplay}`}
            className="flex flex-1 items-center justify-center gap-1.5 font-display text-sm uppercase text-black"
          >
            <PhoneIcon className="h-4 w-4" /> Call Now
          </a>
          <a href="#quote" data-track="quote_click" data-location="header_mobile" className="flex flex-1 items-center justify-center border-l-2 border-black font-display text-sm uppercase text-black">
            Get Quote
          </a>
        </div>
        <div className="relative flex h-14 items-center justify-between border-b-[3px] border-yellow bg-black px-4">
          <a href={site.route}>
            <Logo />
          </a>
          <details className="group">
            <summary aria-label="Main menu" className="flex h-11 w-11 items-center justify-center text-yellow">
              <svg className="h-7 w-7 group-open:hidden" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2.5H3zM3 11h18v2.5H3zM3 16h18v2.5H3z" /></svg>
              <svg className="hidden h-7 w-7 group-open:block" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.6 4.2 12 10.6l6.4-6.4 1.4 1.4-6.4 6.4 6.4 6.4-1.4 1.4-6.4-6.4-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4z" /></svg>
            </summary>
            <nav aria-label="Page sections" className="absolute inset-x-0 top-full border-b-[3px] border-yellow bg-black">
              <ul>
                {site.nav.map((n) => (
                  <li key={n.href} className="border-t border-line">
                    <a href={n.href} className="block px-5 py-3.5 font-semibold uppercase text-yellow">{n.label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
