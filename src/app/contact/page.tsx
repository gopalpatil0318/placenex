import type { Metadata } from "next";
import { Mail, Phone, MessageCircle } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { breadcrumbJsonLd, jsonLdString } from "@/lib/jsonLd";

const PAGE_TITLE = "Contact Placenex — Talk to Our Placement Software Team";
const PAGE_DESCRIPTION =
  "Questions about Placenex? Talk to our team — we typically respond within 24 hours. Email, phone, and chat support for college placement cells across India.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/contact" },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/contact",
    type: "website",
  },
  twitter: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "hello@placenex.in",
    href: "mailto:hello@placenex.in",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 90213 86468",
    href: "tel:+919021386468",
  },
  {
    icon: MessageCircle,
    label: "Response time",
    value: "Within 24 hours",
  },
] as const;

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            breadcrumbJsonLd([
              { name: "Home", url: "/" },
              { name: "Contact", url: "/contact" },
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
              <span>Contact</span>
            </span>
            <h1 className="mt-5 text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Talk to our team
            </h1>
            <p className="mt-6 text-base leading-relaxed text-slate-300 sm:text-lg">
              Questions about features, pricing, or deployment? Send us a
              message and we&apos;ll get back to you.
            </p>
          </div>
        </div>
      </section>

      {/* Body */}
      <section className="bg-white">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.3fr] lg:gap-16">
            {/* Contact info */}
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-foreground">
                Ways to reach us
              </h2>
              <p className="mt-3 text-base text-slate-600">
                Prefer the phone or email? We&apos;re here.
              </p>

              <ul className="mt-8 space-y-4">
                {contactMethods.map((m) => {
                  const Icon = m.icon;
                  const content = (
                    <div className="flex gap-4 rounded-xl border border-slate-100 bg-white p-5 transition-colors hover:border-indigo-200">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                        <Icon size={20} />
                      </div>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                          {m.label}
                        </p>
                        <p className="mt-0.5 text-base font-medium text-slate-900">
                          {m.value}
                        </p>
                      </div>
                    </div>
                  );
                  return (
                    <li key={m.label}>
                      {"href" in m && m.href ? (
                        <a href={m.href}>{content}</a>
                      ) : (
                        content
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
