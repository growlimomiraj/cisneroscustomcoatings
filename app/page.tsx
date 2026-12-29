import type { Metadata } from "next";
import { site, metaDescription } from "@/site.config";
import Header from "@/components/Header";
import StickyCtaBar from "@/components/StickyCtaBar";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import StatStrip from "@/components/sections/StatStrip";
import ReviewsMarquee from "@/components/sections/ReviewsMarquee";
import Services from "@/components/sections/Services";
import ProblemSolution from "@/components/sections/ProblemSolution";
import Industries from "@/components/sections/Industries";
import BeforeAfter from "@/components/sections/BeforeAfter";
import Process from "@/components/sections/Process";
import { OperationsSplit, PublicWorksSplit } from "@/components/sections/Splits";
import WhyChoose from "@/components/sections/WhyChoose";
import Cost from "@/components/sections/Cost";
import Testimonials from "@/components/sections/Testimonials";
import Gallery from "@/components/sections/Gallery";
import QuoteBand from "@/components/sections/QuoteBand";
import { CtaBand, Faq, Footer, BackToTop } from "@/components/sections/Bottom";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: site.title,
  description: metaDescription,
  alternates: { canonical: site.route || "/" },
  openGraph: { title: site.title, description: metaDescription, url: site.route || "/", type: "website" },
};

export default function CommercialFlooringPage() {
  return (
    <div className="pb-[68px] md:pb-0">
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <StatStrip />
        <ReviewsMarquee />
        <div className="cv-auto"><Services /></div>
        <div className="cv-auto"><ProblemSolution /></div>
        <div className="cv-auto"><Industries /></div>
        <div className="cv-auto"><BeforeAfter /></div>
        <div className="cv-auto"><Process /></div>
        <div className="cv-auto"><OperationsSplit /></div>
        <div className="cv-auto"><CtaBand location="cta_band_mid" /></div>
        <div className="cv-auto"><WhyChoose /></div>
        <div className="cv-auto"><PublicWorksSplit /></div>
        <div className="cv-auto"><Cost /></div>
        <div className="cv-auto"><Testimonials /></div>
        <div className="cv-auto"><Gallery /></div>
        <div className="cv-auto"><Faq /></div>
        <div className="cv-auto"><QuoteBand /></div>
      </main>
      <div className="cv-auto"><Footer /></div>
      <StickyCtaBar />
      <BackToTop />
    </div>
  );
}
