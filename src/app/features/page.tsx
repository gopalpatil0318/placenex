import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { featureSections, featuresPageHeading } from "@/data/features";
import { teamRoles } from "@/data/teamRoles";
import FeatureSection from "@/components/features/FeatureSection";
import FeatureSidebar from "@/components/features/FeatureSidebar";
import Button from "@/components/ui/Button";
import ResponsiveTable from "@/components/ui/ResponsiveTable";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/jsonLd";

const PAGE_TITLE =
  "Placenex Features — Complete Placement Lifecycle, Training, Analytics & Compliance";
const PAGE_DESCRIPTION =
  "Every feature of Placenex — placement lifecycle, policy engine, waitlist auto-promotion, student management, training programs, analytics, audit trail, notifications, team roles, and the student portal.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/features" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/features",
    type: "website",
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function FeaturesPage() {
  const sidebarItems = featureSections.map((s) => ({
    id: s.id,
    title: s.title,
  }));

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Features", url: "/features" },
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
              "radial-gradient(circle at 15% 30%, rgba(99,102,241,0.25), transparent 55%), radial-gradient(circle at 85% 70%, rgba(14,165,233,0.22), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pt-24 pb-20 sm:px-6 lg:px-8 lg:pt-28 lg:pb-24">
          <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-300">
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-400"></span>
            <span>Features</span>
          </span>
          <h1 className="mt-5 max-w-4xl text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl">
            {featuresPageHeading}
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Everything inside Placenex — from auto-eligibility and one-click
            round processing to NAAC-ready audit trails and a student portal
            that stops the phone calls.
          </p>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Button href="/demo" size="lg" fullWidthMobile>
              Book a Free Demo
            </Button>
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
            >
              Back to overview
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-24">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-16">
            <FeatureSidebar items={sidebarItems} />

            <div className="min-w-0">
              {featureSections.map((section, i) => (
                <FeatureSection
                  key={section.id}
                  id={section.id}
                  title={section.title}
                  narrative={section.narrative}
                  features={section.features}
                  index={i}
                  extra={
                    section.id === "team-roles" ? <TeamRolesTable /> : undefined
                  }
                />
              ))}

              {/* Closer CTA */}
              <div className="mt-16 rounded-2xl border border-slate-200 bg-gradient-to-br from-indigo-50 via-white to-sky-50 p-8 text-center sm:p-12">
                <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                  See every one of these in a live demo
                </h2>
                <p className="mx-auto mt-3 max-w-xl text-base text-slate-600">
                  We&apos;ll set up Placenex with your college&apos;s structure
                  in 30 minutes. No slides.
                </p>
                <div className="mt-6 flex justify-center">
                  <Button href="/demo" size="lg" fullWidthMobile>
                    Book a Free Demo
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function TeamRolesTable() {
  return (
    <ResponsiveTable>
      <table className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <thead>
          <tr className="bg-slate-100">
            <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
              Role
            </th>
            <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
              What They See and Do
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {teamRoles.map((row) => (
            <tr key={row.role}>
              <td className="px-6 py-4 align-top text-sm font-semibold text-slate-900 sm:text-base">
                {row.role}
              </td>
              <td className="px-6 py-4 align-top text-sm text-slate-600 sm:text-base">
                {row.access}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </ResponsiveTable>
  );
}
