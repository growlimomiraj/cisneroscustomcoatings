import { site } from "@/site.config";

/** Minimal header for secondary pages (thank-you, privacy). */
export default function SimpleHeader() {
  return (
    <header className="border-b-[3px] border-yellow bg-black">
      <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
        <a href={site.route} className="font-display uppercase leading-[0.95]">
          <span className="block text-2xl text-yellow">Cisneros</span>
          <span className="block text-xs text-white">Decorative Concrete</span>
        </a>
      </div>
    </header>
  );
}
