export interface NavLink {
  label: string;
  href: string;
}

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

export const navCtaLabel = "Book a Free Demo";
export const navCtaHref = "/demo";

export const footerTagline = "Placenex — Training & Placement, Simplified.";

export const footerLinks = {
  product: [
    { label: "Features", href: "/features" },
    { label: "Pricing", href: "/pricing" },
  ],
  company: [
    { label: "Contact", href: "/contact" },
  ],
} as const;
