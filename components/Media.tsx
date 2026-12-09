import Image from "next/image";
import type { ImageAsset } from "@/site.config";

type Props = {
  img: ImageAsset;
  /** Shown on the placeholder until a real photo is set in site.config.ts */
  placeholder: string;
  sizes: string;
  /** Aspect ratio class, default 4:3 */
  aspect?: string;
  className?: string;
};

/** Fixed-ratio box so there is never layout shift, with or without a photo. */
export default function Media({ img, placeholder, sizes, aspect = "aspect-[4/3]", className = "" }: Props) {
  return (
    <div className={`relative w-full overflow-hidden bg-[#2a2a2a] ${aspect} ${className}`}>
      {img ? (
        <Image src={img.src} alt={img.alt} width={img.width} height={img.height} sizes={sizes} quality={70} loading="lazy" className="h-full w-full object-cover" />
      ) : (
        <div role="img" aria-label={`Photo placeholder: ${placeholder}`} className="flex h-full w-full items-center justify-center p-4 text-center text-sm font-semibold uppercase tracking-wide text-soft">
          Photo needed: {placeholder}
        </div>
      )}
    </div>
  );
}
