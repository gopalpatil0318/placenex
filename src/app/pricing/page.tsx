import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Button from "@/components/ui/Button";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/jsonLd";

const PAGE_TITLE =
  "Placenex Pricing — Plans for Every College Size in India";
const PAGE_DESCRIPTION =
  "Placenex has placement management plans for every college size. Unlimited students, jobs, and drives — every feature on every plan. Talk to our team for a quote tailored to your student count.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/pricing",
    type: "website",
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const highlights = [
  "Unlimited students, jobs, and drives",
  "Every feature on every plan — no add-on fees",
  "NAAC/AICTE-ready audit trail + data exports (report templates on roadmap)",
  "Onboarding and data migration included",
  "Email and chat support with dedicated account manager",
];

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Pricing", url: "/pricing" },
            ]),
          ),
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-dark text-white">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.25), transparent 55%), radial-gradient(circle at 80% 70%, rgba(14,165,233,0.22), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-16 sm:px-6 lg:px-8 lg:pt-28">
          <div className="mx-auto max-w-3xl text-center">
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
              <span>Pricing</span>
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Plans for every college size
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              Whether you have 200 students or 5,000 — Placenex scales with
              you. Pricing is based on student count and tailored to your
              college.
            </p>
          </div>
        </div>
      </section>

      {/* Card */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-8 shadow-xl shadow-indigo-500/5 sm:p-12">
            <div className="relative">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600">
                Custom Pricing
              </span>
              <h2 className="mt-5 text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Contact us for a quote
              </h2>
              <p className="mt-4 text-base text-slate-600 sm:text-lg">
                Every Placenex plan includes every feature. You only pay based
                on your student count. No surprise fees.
              </p>

              <ul className="mt-8 space-y-3">
                {highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span className="text-sm text-slate-700 sm:text-base">
                      {h}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Button href="/demo" size="lg" fullWidthMobile>
                  Book a Free Demo
                </Button>
                <Button
                  href="/contact"
                  size="lg"
                  variant="secondary"
                  fullWidthMobile
                >
                  Talk to Sales
                </Button>
              </div>
              <p className="mt-6 text-xs text-slate-500">
                Prefer email?{" "}
                <Link
                  href="/contact"
                  className="font-semibold text-indigo-600 hover:text-indigo-700"
                >
                  Send us a message
                </Link>{" "}
                and we&apos;ll share pricing that fits your college.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
