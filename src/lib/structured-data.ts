import { isConfirmed, legal, site } from "@/content/site";

/**
 * schema.org Organization. Unconfirmed facts (company number, registered
 * office, VAT number) are omitted entirely until confirmed in content/site.ts —
 * they are never emitted as placeholders.
 */
export function organizationJsonLd() {
  const org: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${site.url}/#organization`,
    name: legal.name.value,
    legalName: legal.name.value,
    url: `${site.url}/`,
    description: site.description,
    foundingDate: legal.incorporated.value,
    areaServed: "GB",
    brand: {
      "@type": "Brand",
      name: "TeraSnow",
      url: site.terasnowUrl,
    },
  };

  if (isConfirmed(legal.companyNumber)) {
    org.identifier = {
      "@type": "PropertyValue",
      propertyID: "Companies House registration number",
      value: legal.companyNumber.value,
    };
  }
  if (isConfirmed(legal.registeredOffice)) {
    org.address = {
      "@type": "PostalAddress",
      streetAddress: legal.registeredOffice.value,
      addressCountry: "GB",
    };
  }
  if (isConfirmed(legal.vatNumber)) {
    org.vatID = legal.vatNumber.value;
  }

  return org;
}
