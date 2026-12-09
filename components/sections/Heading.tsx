type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  /** Section background the heading sits on */
  tone?: "light" | "dark";
};

/** Orange eyebrow with a short rule + Montserrat headline + optional intro. */
export default function Heading({ eyebrow, title, intro, center = false, tone = "light" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      {eyebrow ? (
        <p className={`flex items-center gap-3 text-sm font-bold uppercase tracking-[0.14em] ${dark ? "text-orange" : "text-orange-dark"} ${center ? "justify-center" : ""}`}>
          <span className="h-0.5 w-8 rounded-full bg-orange" aria-hidden="true" />
          {eyebrow}
        </p>
      ) : null}
      <h2 className={`mt-3 text-[1.85rem] font-extrabold leading-tight md:text-[2.6rem] ${dark ? "text-white" : "text-ink"}`}>{title}</h2>
      {intro ? <p className={`mt-4 text-lg ${dark ? "text-white/80" : "text-muted"}`}>{intro}</p> : null}
    </div>
  );
}
