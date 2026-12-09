import CtaButtons from "./CtaButtons";

/** Always-visible mobile bar, edge to edge (page has matching bottom padding). */
export default function StickyCtaBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 border-t-[3px] border-black md:hidden">
      <CtaButtons location="sticky_mobile" flush />
    </div>
  );
}
