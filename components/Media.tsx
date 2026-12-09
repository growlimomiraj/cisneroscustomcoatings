import Image from "next/image";
import type { ImageAsset } from "@/site.config";

type Props = {
  img: ImageAsset;
  /** Shown on the gray placeholder until a real photo is set in site.config.ts */
  placeholder: string;
  sizes: string;
  className?: string;
};

/** Fixed 4:3 box so there is never layout shift, with or without a photo. */
export default function Media({ img, placeholder, sizes, className = "" }: Props) {
  return (
    <div className={`relative aspect-[4/3] w-full overflow-hidden bg-band ${className}`}>
      {img ? (
        <Image
          src={img.src}
          alt={img.alt}
          width={img.width}
          height={img.height}
          sizes={sizes}
          quality={70}
          loading="lazy"
          className="h-full w-full object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={`Photo placeholder: ${placeholder}`}
          className="flex h-full w-full items-center justify-center border-2 border-dashed border-line p-4 text-center text-sm font-medium text-muted"
        >
          PHOTO NEEDED: {placeholder}
        </div>
      )}
    </div>
  );
}
