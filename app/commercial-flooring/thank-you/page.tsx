import type { Metadata } from "next";
import { site } from "@/site.config";
import { PhoneIcon } from "@/components/icons";
import { Footer } from "@/components/sections/Bottom";
import SimpleHeader from "@/components/SimpleHeader";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: `Thank You | ${site.businessName}`,
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <SimpleHeader />
      <main className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-display text-4xl leading-tight text-yellow md:text-5xl">Thanks — We Got Your Request</h1>
        <p className="mt-4 text-lg text-white">We&apos;ll contact you about your project. Need us sooner?</p>
        <a
          href={site.phoneHref}
          data-track="phone_click"
          data-location="thank_you"
          aria-label={`Call Now ${site.phoneDisplay}`}
          className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-2 border-[3px] border-black bg-yellow px-8 font-display text-xl uppercase text-black hover:bg-white sm:w-auto"
        >
          <PhoneIcon />
          Call Now
        </a>
      </main>
      <Footer />
    </>
  );
}
