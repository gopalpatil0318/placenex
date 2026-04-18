import type { Metadata } from "next";
import DemoForm from "@/components/forms/DemoForm";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/jsonLd";

const PAGE_TITLE =
  "Book a Free Demo — See Placenex Configured for Your College";
const PAGE_DESCRIPTION =
  "Tell us about your college. We'll set up Placenex with your departments, batches, and placement policies — and walk you through a personalised demo in 30 minutes.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/demo" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/demo",
    type: "website",
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

export default function DemoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Book a Demo", url: "/demo" },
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
              <span>Book a Demo</span>
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              See Placenex set up for{" "}
              <span className="bg-gradient-to-r from-indigo-400 to-sky-400 bg-clip-text text-transparent">
                your college
              </span>
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              Share a few details below. We&apos;ll configure Placenex with
              your departments, batches, and placement policies — and walk you
              through it live.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <DemoForm />
          <p className="mt-6 text-center text-xs text-slate-500">
            No credit card required. Explore every feature on a free trial.
          </p>
        </div>
      </section>
    </>
  );
}
