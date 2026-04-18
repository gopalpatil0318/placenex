import Link from "next/link";
import { Mail } from "lucide-react";
import { footerTagline, footerLinks } from "@/data/navigation";
import { ORG_CONTACT } from "@/lib/seo";

export default function Footer() {
  return (
    <footer className="bg-dark text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              className="text-xl font-bold tracking-tight text-white"
            >
              Placenex
            </Link>
            <p className="mt-3 text-sm leading-relaxed">{footerTagline}</p>

            <a
              href={`mailto:${ORG_CONTACT.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm transition-colors hover:text-white"
            >
              <Mail size={16} aria-hidden="true" />
              <span>{ORG_CONTACT.email}</span>
            </a>
          </div>

          {/* Product */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm transition-colors hover:text-white"
                >
                  Home
                </Link>
              </li>
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href="/sitemap.xml"
                  className="text-sm transition-colors hover:text-white"
                >
                  Sitemap
                </a>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Company
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              <li>
                <span
                  className="cursor-not-allowed text-sm text-slate-500"
                  title="Coming soon"
                >
                  Privacy Policy <span className="text-xs">(coming soon)</span>
                </span>
              </li>
              <li>
                <span
                  className="cursor-not-allowed text-sm text-slate-500"
                  title="Coming soon"
                >
                  Terms of Service{" "}
                  <span className="text-xs">(coming soon)</span>
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 border-t border-slate-800 pt-8 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} Placenex. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
