import Image from "next/image";
import { site } from "@/site.config";
import CtaButtons from "./CtaButtons";
import { PhoneIcon } from "./icons";

export default function Header() {
  return (
    <header className="border-b border-line bg-white">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4">
        <a href={site.route} className="text-lg font-bold leading-tight text-ink">
          {site.logo ? (
            <Image src={site.logo.src} alt={site.businessName} width={site.logo.width} height={site.logo.height} className="h-10 w-auto" loading="eager" />
          ) : (
            site.businessName
          )}
        </a>

        {/* Desktop: compact button pair */}
        <div className="hidden md:block">
          <CtaButtons location="header" compact />
        </div>

        {/* Mobile: Call Now icon only (sticky bar handles the rest) */}
        <a
          href={site.phoneHref}
          data-track="phone_click"
          data-location="header_mobile"
          aria-label={`Call Now ${site.phoneDisplay}`}
          className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-accent text-white md:hidden"
        >
          <PhoneIcon />
        </a>
      </div>
    </header>
  );
}
