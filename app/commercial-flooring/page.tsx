import type { Metadata } from "next";
import { site, metaDescription } from "@/site.config";
import Header from "@/components/Header";
import StickyCtaBar from "@/components/StickyCtaBar";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import QuoteBand from "@/components/sections/QuoteBand";
import StatStrip from "@/components/sections/StatStrip";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import { OperationsSplit, HeavyTrafficSplit, PublicWorksSplit } from "@/components/sections/Splits";
import Process from "@/components/sections/Process";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Cost from "@/components/sections/Cost";
import Testimonials from "@/components/sections/Testimonials";
import WhyChoose from "@/components/sections/WhyChoose";
import Gallery from "@/components/sections/Gallery";
import { CallBar, Faq, Areas, Footer, BackToTop } from "@/components/sections/Bottom";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: site.title,
  description: metaDescription,
  alternates: { canonical: site.route },
  openGraph: { title: site.title, description: metaDescription, url: site.route, type: "website" },
};

/** Section order follows the approved reference layout. */
export default function CommercialFlooringPage() {
  return (
    <div className="pb-[60px] md:pb-0">
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <QuoteBand variant="top" />
        <StatStrip />
        <div className="cv-auto"><ProblemSolution /></div>
        <div className="cv-auto"><Services /></div>
        <div className="cv-auto"><OperationsSplit /></div>
        <div className="cv-auto"><Process /></div>
        <div className="cv-auto"><BeforeAfter /></div>
        <div className="cv-auto"><Industries /></div>
        <div className="cv-auto"><HeavyTrafficSplit /></div>
        <div className="cv-auto"><PublicWorksSplit /></div>
        <div className="cv-auto"><WhyChoose /></div>
        <div className="cv-auto"><CallBar location="call_bar_mid" /></div>
        <div className="cv-auto"><Cost /></div>
        <div className="cv-auto"><Testimonials /></div>
        <div className="cv-auto"><Gallery /></div>
        <div className="cv-auto"><Faq /></div>
        <div className="cv-auto"><QuoteBand variant="closing" /></div>
        <div className="cv-auto"><Areas /></div>
        <div className="cv-auto"><CallBar location="call_bar_bottom" /></div>
      </main>
      <div className="cv-auto"><Footer /></div>
      <StickyCtaBar />
      <BackToTop />
    </div>
  );
}
