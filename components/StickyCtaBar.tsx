import CtaButtons from "./CtaButtons";

/** Always-visible mobile bar (page has matching bottom padding). */
export default function StickyCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-ink p-2 shadow-lift md:hidden">
      <CtaButtons location="sticky_mobile" flush />
    </div>
  );
}
