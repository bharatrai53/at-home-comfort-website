import { assistedLivingAreas } from "../data/localPages";
import { SITE_URL, SITE_NAME, ADDRESS, MAPS_URL } from "./site";

export const serviceAreas = assistedLivingAreas.map(({ label }) => label);

export function buildBreadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: new URL(item.path, SITE_URL).toString(),
    })),
  };
}

export function buildFaqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function buildLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${SITE_URL}/#business`,
    name: SITE_NAME,
    image: `${SITE_URL}/outside.jpg`,
    logo: `${SITE_URL}/optimized/icon-512.png`,
    url: `${SITE_URL}/`,
    telephone: "+1-925-605-6218",
    faxNumber: "+1-209-647-2163",
    email: "admin@athomecomfortliving.com",
    address: {
      "@type": "PostalAddress",
      streetAddress: ADDRESS.street,
      addressLocality: ADDRESS.city,
      addressRegion: ADDRESS.region,
      postalCode: ADDRESS.postalCode,
      addressCountry: "US",
    },
    hasMap: MAPS_URL,
    areaServed: serviceAreas,
    description:
      "Small personalized assisted living home in Manteca, CA providing warm, family-style senior care.",
    identifier: "Facility License #392701886",
  };
}

export function buildWebsiteSchema() {
  return {
    "@context": "https://schema.org", "@type": "WebSite",
    "@id": `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: SITE_NAME,
    alternateName: "At Home Comfort", inLanguage: "en-US",
    publisher: { "@id": `${SITE_URL}/#business` },
  };
}

export function buildWebPageSchema({ title, description, path, image }) {
  const url = new URL(path, SITE_URL).toString();
  return {
    "@context": "https://schema.org",
    "@type": path === "/about/" ? "AboutPage" : path === "/schedule-a-tour/" ? "ContactPage" : "WebPage",
    "@id": `${url}#webpage`, url, name: title, description, inLanguage: "en-US",
    isPartOf: { "@id": `${SITE_URL}/#website` },
    about: { "@id": `${SITE_URL}/#business` },
    publisher: { "@id": `${SITE_URL}/#business` },
    ...(image ? { primaryImageOfPage: { "@type": "ImageObject", url: new URL(image, SITE_URL).toString() } } : {}),
  };
}
