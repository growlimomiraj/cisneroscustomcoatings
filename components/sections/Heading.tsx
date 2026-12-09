type Props = {
  eyebrow?: string;
  title: string;
  intro?: string;
  center?: boolean;
  /** Title color: yellow (default) or white */
  tone?: "yellow" | "white" | "black";
};

/** Eyebrow (small caps) + big display headline + optional intro — the reference's heading pattern. */
export default function Heading({ eyebrow, title, intro, center = false, tone = "yellow" }: Props) {
  const color = tone === "yellow" ? "text-yellow" : tone === "white" ? "text-white" : "text-black";
  return (
    <div className={center ? "text-center" : ""}>
      {eyebrow ? (
        <p className={`text-sm font-bold uppercase tracking-[0.12em] ${tone === "black" ? "text-black" : "text-yellow"}`}>{eyebrow}</p>
      ) : null}
      <h2 className={`mt-2 font-display text-[1.9rem] leading-[1.08] md:text-5xl ${color}`}>{title}</h2>
      {intro ? (
        <p className={`mt-4 text-lg ${tone === "black" ? "text-black" : "text-white"} ${center ? "mx-auto max-w-3xl" : "max-w-3xl"}`}>{intro}</p>
      ) : null}
    </div>
  );
}
