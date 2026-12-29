import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "./CtaButtons";
import { PhoneIcon } from "./icons";

function Logo() {
  if (site.logo) {
    return (
      <Image
        src={site.logo.src}
        alt={site.businessName}
        width={site.logo.width}
        height={site.logo.height}
        sizes="(min-width: 768px) 220px, 160px"
        quality={75}
        loading="eager"
        className="h-[34px] w-auto md:h-[46px]"
      />
    );
  }
  return <span className="font-heading text-xl font-extrabold text-white">{site.businessName}</span>;
}

/** Single sticky charcoal bar (the logo's own background is the same #232323). */
export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 md:h-[76px]">
        <a href={site.route || "/"} className="shrink-0">
          <Logo />
        </a>

        <nav aria-label="Page sections" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {site.nav.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="rounded-md px-3 py-2 text-[15px] font-semibold text-white/85 hover:bg-white/10 hover:text-white">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a href={site.phoneHref} data-track="phone_click" data-location="header_number" className="hidden text-right leading-tight xl:block">
            <span className="block text-xs font-semibold uppercase tracking-wider text-orange">Call hotline</span>
            <span className="font-heading text-lg font-bold text-white">{site.phoneDisplay}</span>
          </a>
          <CtaButtons location="header" tone="dark" compact />
        </div>

        {/* Mobile: call icon + menu */}
        <div className="flex items-center gap-1 md:hidden">
          <a
            href={site.phoneHref}
            data-track="phone_click"
            data-location="header_mobile"
            aria-label={`Call Now ${site.phoneDisplay}`}
            className="flex h-11 w-11 items-center justify-center rounded-lg bg-brand text-white"
          >
            <PhoneIcon className="h-5 w-5" />
          </a>
          <details className="group">
            <summary aria-label="Main menu" className="flex h-11 w-11 items-center justify-center text-white">
              <svg className="h-7 w-7 group-open:hidden" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 6h18v2H3zM3 11h18v2H3zM3 16h18v2H3z" /></svg>
              <svg className="hidden h-7 w-7 group-open:block" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5.6 4.2 12 10.6l6.4-6.4 1.4 1.4-6.4 6.4 6.4 6.4-1.4 1.4-6.4-6.4-6.4 6.4-1.4-1.4 6.4-6.4-6.4-6.4z" /></svg>
            </summary>
            <nav aria-label="Page sections" className="absolute inset-x-0 top-full border-t border-white/10 bg-ink shadow-lift">
              <ul className="px-2 py-2">
                {site.nav.map((n) => (
                  <li key={n.href}>
                    <a href={n.href} className="block rounded-md px-4 py-3 font-semibold text-white hover:bg-white/10">{n.label}</a>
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
