import type { Metadata } from "next";
import { site } from "@/site.config";
import { CheckIcon, PhoneIcon } from "@/components/icons";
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
      <main className="bg-mist px-4 py-16 md:py-24">
        <div className="mx-auto max-w-xl rounded-2xl bg-white p-8 text-center shadow-card md:p-10">
          <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-soft text-orange-deep">
            <CheckIcon className="h-8 w-8" />
          </span>
          <h1 className="mt-6 text-3xl font-extrabold leading-tight text-ink md:text-4xl">Thanks — We Got Your Request</h1>
          <p className="mt-4 text-lg text-muted">We&apos;ll contact you about your project. Need us sooner?</p>
          <a
            href={site.phoneHref}
            data-track="phone_click"
            data-location="thank_you"
            aria-label={`Call Now ${site.phoneDisplay}`}
            className="bg-brand mt-8 inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[10px] px-8 font-heading text-lg font-bold text-white sm:w-auto"
          >
            <PhoneIcon />
            Call Now
          </a>
        </div>
      </main>
      <Footer />
    </>
  );
}
