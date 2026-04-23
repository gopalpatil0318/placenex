/**
 * Central SEO configuration.
 * Set NEXT_PUBLIC_SITE_URL in production (e.g. https://placenex.in).
 */

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://placenex.in";

export const SITE_NAME = "Placenex";

export const SITE_TAGLINE = "Training & Placement, Simplified.";

export const DEFAULT_TITLE =
  "Placenex — College Placement Management Software | Training & Placement Automation";

export const DEFAULT_DESCRIPTION =
  "Automate your college placement cell — job drives, eligibility, selections, offers, waitlists, training, NAAC reports. One platform for Engineering, MBA, Diploma, Pharmacy, Medical colleges.";

export const SITE_KEYWORDS = [
  "college placement management software",
  "training and placement cell software",
  "campus placement automation",
  "placement cell management system",
  "TPO software",
  "NAAC placement reports",
  "college placement portal India",
  "placement management system India",
  "AICTE placement software",
  "engineering college placement software",
  "MBA placement tracking",
  "placement drive automation",
  "student placement portal",
  "skill based job matching placement",
  "off campus placement reporting",
  "placement eligibility automation",
  "role based access control college",
  "dynamic permissions placement software",
  "customizable roles college placement",
  "per user permission management college",
  "staff permission override placement software",
  "individual staff access control college",
  "college permission management",
];

export const ORG_CONTACT = {
  email: "hello@placenex.in",
  phone: "+91-9021386468",
  country: "IN",
  locale: "en_IN",
};

export function absoluteUrl(path = "/"): string {
  if (path.startsWith("http")) return path;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${normalized}`;
}
