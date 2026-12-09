import type { Metadata } from "next";
import { site } from "@/site.config";
import { Footer } from "@/components/sections/Bottom";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Privacy Policy | ${site.businessName}`,
  description: `How ${site.businessName} handles information submitted on this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
          <a href={site.route} className="text-lg font-bold text-ink">{site.businessName}</a>
        </div>
      </header>
      <main className="mx-auto max-w-2xl space-y-4 px-4 py-12">
        <h1 className="text-3xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted">Last updated: {site.privacyLastUpdated}</p>
        <h2 className="pt-2 text-xl font-bold">What we collect</h2>
        <p>
          When you request a quote, we collect your name, company, phone, email, facility type, service and approximate
          square footage. We also record ad campaign details (such as a Google Ads click ID) that come with your visit.
        </p>
        <h2 className="pt-2 text-xl font-bold">Why we collect it</h2>
        <p>We use this information only to respond to your request, prepare your quote and contact you about your project.</p>
        <h2 className="pt-2 text-xl font-bold">Cookies, ads and analytics</h2>
        <p>
          This site uses Google Tag Manager, Google Ads and analytics cookies to measure visits and ad performance. You can
          block or delete cookies in your browser settings, and manage Google ad personalization at adssettings.google.com.
        </p>
        <h2 className="pt-2 text-xl font-bold">We do not sell your data</h2>
        <p>We never sell or rent your personal information.</p>
        <h2 className="pt-2 text-xl font-bold">Access or deletion</h2>
        <p>
          To see or delete the information we hold about you, email{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-accent underline">{site.email}</a>.
        </p>
      </main>
      <Footer />
    </>
  );
}
