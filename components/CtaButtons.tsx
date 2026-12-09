import { site } from "@/site.config";
import { PhoneIcon } from "./icons";

type Props = {
  /** Sent as the `location` param on phone_click / quote_click */
  location: string;
  compact?: boolean;
  /** Edge-to-edge, no gap, square (mobile sticky bar) */
  flush?: boolean;
  /** Stack vertically on desktop too (call bar) */
  stacked?: boolean;
  className?: string;
};

/**
 * The ONLY CTA pair: "Call Now" (yellow) + "Get Quote" (navy), always in this order.
 * Styled after the reference: square corners, 3px black border, display font.
 * No client JS — clicks are tracked by the delegated listener in <Tracking />.
 */
export default function CtaButtons({ location, compact = false, flush = false, stacked = false, className = "" }: Props) {
  const size = flush
    ? "min-h-14 px-3 text-lg"
    : compact
      ? "min-h-11 px-4 text-base"
      : "min-h-14 px-3 text-lg md:px-6 md:text-2xl";
  const border = flush ? "" : "border-[3px] border-black";
  const base = `inline-flex flex-1 items-center whitespace-nowrap justify-center gap-2 font-display uppercase leading-none ${size} ${border} ${stacked ? "md:w-full" : "md:flex-none"}`;

  return (
    <div className={`flex w-full ${flush ? "gap-0" : "gap-3"} ${stacked ? "md:flex-col md:w-72" : "md:w-auto"} ${className}`}>
      <a
        href={site.phoneHref}
        data-track="phone_click"
        data-location={location}
        className={`${base} bg-yellow text-black hover:bg-white`}
        aria-label={`Call Now ${site.phoneDisplay}`}
      >
        <PhoneIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
        Call Now
      </a>
      <a
        href="#quote"
        data-track="quote_click"
        data-location={location}
        className={`${base} bg-navy text-yellow hover:bg-black`}
      >
        Get Quote
      </a>
    </div>
  );
}
