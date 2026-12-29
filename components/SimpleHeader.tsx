import Image from "next/image";
import { site } from "@/site.config";

/** Minimal header for secondary pages (thank-you, privacy). */
export default function SimpleHeader() {
  return (
    <header className="bg-ink">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4 md:h-[76px]">
        <a href={site.route || "/"}>
          {site.logo ? (
            <Image src={site.logo.src} alt={site.businessName} width={site.logo.width} height={site.logo.height} sizes="220px" quality={75} loading="eager" className="h-[34px] w-auto md:h-[46px]" />
          ) : (
            <span className="font-heading text-xl font-extrabold text-white">{site.businessName}</span>
          )}
        </a>
      </div>
    </header>
  );
}
