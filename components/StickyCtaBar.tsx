import CtaButtons from "./CtaButtons";

/** Always-visible mobile bar. Page has matching bottom padding so nothing is covered. */
export default function StickyCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white p-3 md:hidden">
      <CtaButtons location="sticky_mobile" />
    </div>
  );
}
