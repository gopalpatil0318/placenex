import {
  SITE_URL,
  SITE_NAME,
  SITE_TAGLINE,
  DEFAULT_DESCRIPTION,
  ORG_CONTACT,
  absoluteUrl,
} from "./seo";

/**
 * JSON-LD helpers. Inject via <script type="application/ld+json">.
 * All builders return plain objects — serialize with JSON.stringify.
 */

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: absoluteUrl("/icon.svg"),
    description: DEFAULT_DESCRIPTION,
    slogan: SITE_TAGLINE,
    contactPoint: [
      {
        "@type": "ContactPoint",
        email: ORG_CONTACT.email,
        telephone: ORG_CONTACT.phone,
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: ORG_CONTACT.country,
    },
  };
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/features?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: SITE_NAME,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Placement Management Software",
    operatingSystem: "Web",
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "INR",
      availability: "https://schema.org/InStock",
      description: "Custom pricing based on college size. Free demo available.",
    },
    publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL },
    featureList: [
      "Placement Lifecycle Automation",
      "Placement Policy Engine",
      "Waitlist Auto-Promotion",
      "Student Profile Management",
      "Training Program Management",
      "Real-time Analytics Dashboards",
      "NAAC & AICTE Audit Trail",
      "Automated Notifications",
      "Role-based & Per-user Access Control",
      "Student Self-Service Portal",
    ],
  };
}

export function breadcrumbJsonLd(items: readonly BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.url),
    })),
  };
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function faqJsonLd(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((q) => ({
      "@type": "Question",
      name: q.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: q.answer,
      },
    })),
  };
}

/**
 * Tiny helper that stringifies JSON-LD safely for direct injection
 * into a <script> tag (escapes closing-script sequences).
 */
export function jsonLdString(data: unknown): string {
  return JSON.stringify(data).replaceAll("<", String.raw`\u003c`);
}
