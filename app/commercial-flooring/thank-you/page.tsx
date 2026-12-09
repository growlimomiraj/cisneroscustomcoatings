import type { Metadata } from "next";
import { site } from "@/site.config";
import { PhoneIcon } from "@/components/icons";
import { Footer } from "@/components/sections/Bottom";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Thank You | ${site.businessName}`,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex h-16 max-w-6xl items-center px-4">
          <a href={site.route} className="text-lg font-bold text-ink">{site.businessName}</a>
        </div>
      </header>
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-3xl font-bold">Thanks — We Got Your Request</h1>
        <p className="mt-4 text-lg text-muted">We&apos;ll contact you about your project. Need us sooner?</p>
        <a
          href={site.phoneHref}
          data-track="phone_click"
          data-location="thank_you"
          aria-label={`Call Now ${site.phoneDisplay}`}
          className="mt-8 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-accent px-6 font-semibold text-white hover:opacity-90 sm:w-auto"
        >
          <PhoneIcon />
          Call Now
        </a>
      </main>
      <Footer />
    </>
  );
}
