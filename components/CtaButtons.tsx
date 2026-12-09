import { site } from "@/site.config";
import { PhoneIcon } from "./icons";

type Props = {
  /** Sent as the `location` param on phone_click / quote_click */
  location: string;
  /** Background the pair sits on: "light" (white/grey sections) or "dark" (charcoal/photo sections) */
  tone?: "light" | "dark";
  compact?: boolean;
  /** Edge-to-edge mobile sticky bar */
  flush?: boolean;
  className?: string;
};

/**
 * The ONLY CTA pair: "Call Now" (brand orange, primary) then "Get Quote" (scrolls to #quote).
 * No client JS — clicks are tracked by the delegated listener in <Tracking />.
 */
export default function CtaButtons({ location, tone = "light", compact = false, flush = false, className = "" }: Props) {
  const size = flush
    ? "min-h-[52px] px-3 text-base"
    : compact
      ? "min-h-11 px-4 text-sm"
      : "min-h-[52px] px-6 text-base md:px-7 md:text-lg";
  const shape = flush ? "rounded-lg" : "rounded-[10px]";
  const base = `inline-flex flex-1 items-center justify-center gap-2 whitespace-nowrap font-heading font-bold transition-colors ${size} ${shape} md:flex-none`;
  const secondary =
    tone === "dark"
      ? "border-2 border-white/80 text-white hover:bg-white hover:text-ink"
      : "border-2 border-ink text-ink hover:bg-ink hover:text-white";

  return (
    <div className={`flex w-full gap-3 ${flush ? "gap-2" : ""} md:w-auto ${className}`}>
      <a
        href={site.phoneHref}
        data-track="phone_click"
        data-location={location}
        className={`${base} bg-brand text-white shadow-sm`}
        aria-label={`Call Now ${site.phoneDisplay}`}
      >
        <PhoneIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
        Call Now
      </a>
      <a
        href="#quote"
        data-track="quote_click"
        data-location={location}
        className={`${base} ${flush ? "bg-white text-ink" : secondary}`}
      >
        Get Quote
      </a>
    </div>
  );
}
