export interface CtaButton {
  label: string;
  description: string;
  variant: "primary" | "secondary" | "outline" | "ghost";
  href: string;
}

export const ctaHeading = "Ready to See It in Action?";

export const ctaSubtext =
  "Whether you have 200 students or 5,000 — Placenex works the same way. Fully automated. Always audit-ready.";

export const ctaButtons: CtaButton[] = [
  {
    label: "Book a Free Demo",
    description:
      "We'll set up a demo with your college's structure in 30 minutes",
    variant: "primary",
    href: "/demo",
  },
  {
    label: "Start Free Trial",
    description: "Explore every feature. No credit card needed.",
    variant: "secondary",
    href: "/demo",
  },
  {
    label: "Contact Us",
    description: "Questions? Talk to our team.",
    variant: "outline",
    href: "/contact",
  },
  {
    label: "See Pricing",
    description: "Plans for every college size",
    variant: "ghost",
    href: "/pricing",
  },
];
