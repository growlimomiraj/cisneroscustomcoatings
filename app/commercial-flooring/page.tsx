import type { Metadata } from "next";
import { site, metaDescription } from "@/site.config";
import Header from "@/components/Header";
import StickyCtaBar from "@/components/StickyCtaBar";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/sections/Hero";
import TrustStrip from "@/components/sections/TrustStrip";
import Services from "@/components/sections/Services";
import Industries from "@/components/sections/Industries";
import BeforeAfter from "@/components/sections/BeforeAfter";
import { Why, Process } from "@/components/sections/WhyProcess";
import Testimonials from "@/components/sections/Testimonials";
import { FinalCta, Faq, Footer } from "@/components/sections/Bottom";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: site.title,
  description: metaDescription,
  alternates: { canonical: site.route },
  openGraph: { title: site.title, description: metaDescription, url: site.route, type: "website" },
};

export default function CommercialFlooringPage() {
  return (
    <div className="pb-[76px] md:pb-0">
      <JsonLd />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <div className="cv-auto"><Services /></div>
        <div className="cv-auto"><Industries /></div>
        <div className="cv-auto"><BeforeAfter /></div>
        <div className="cv-auto"><Why /></div>
        <div className="cv-auto"><Process /></div>
        <div className="cv-auto"><Testimonials /></div>
        <div className="cv-auto"><FinalCta /></div>
        <div className="cv-auto"><Faq /></div>
      </main>
      <div className="cv-auto"><Footer /></div>
      <StickyCtaBar />
    </div>
  );
}
