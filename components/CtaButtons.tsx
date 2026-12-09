import { site } from "@/site.config";
import { PhoneIcon } from "./icons";

type Props = {
  /** Sent as the `location` param on phone_click / quote_click */
  location: string;
  /** "light" = on white/gray backgrounds; "dark" = on charcoal/photo backgrounds */
  tone?: "light" | "dark";
  compact?: boolean;
  className?: string;
};

/**
 * The ONLY CTA on the page: "Call Now" (primary) + "Get Quote" (secondary), always in this order.
 * No client JS — clicks are tracked by the delegated listener in <Tracking />.
 */
export default function CtaButtons({ location, tone = "light", compact = false, className = "" }: Props) {
  const size = compact ? "min-h-10 px-4 text-sm" : "min-h-12 px-6 text-base";
  const base = `inline-flex flex-1 md:flex-none items-center justify-center gap-2 rounded-md font-semibold ${size}`;
  const secondary =
    tone === "dark"
      ? "border-2 border-white text-white hover:bg-white hover:text-ink"
      : "border-2 border-accent text-accent hover:bg-accent hover:text-white";

  return (
    <div className={`flex w-full gap-3 md:w-auto ${className}`}>
      <a
        href={site.phoneHref}
        data-track="phone_click"
        data-location={location}
        className={`${base} border-2 border-accent bg-accent text-white hover:opacity-90`}
        aria-label={`Call Now ${site.phoneDisplay}`}
      >
        <PhoneIcon className={compact ? "h-4 w-4" : "h-5 w-5"} />
        Call Now
      </a>
      <a href="#quote" data-track="quote_click" data-location={location} className={`${base} ${secondary}`}>
        Get Quote
      </a>
    </div>
  );
}
