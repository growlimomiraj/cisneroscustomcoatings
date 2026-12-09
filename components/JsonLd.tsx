import { site } from "@/site.config";

/** LocalBusiness — name, phone, areaServed. Deliberately NO street address and NO rating markup. */
export default function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: site.businessName,
    telephone: "+1-661-390-0034",
    email: site.email,
    url: `${site.siteUrl}${site.route}`,
    areaServed: { "@type": "AdministrativeArea", name: site.serviceArea },
    description: "Commercial concrete polishing, epoxy flooring and industrial coatings.",
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
