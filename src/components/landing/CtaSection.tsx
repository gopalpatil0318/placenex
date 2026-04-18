"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Button from "@/components/ui/Button";
import { ctaButtons, ctaHeading, ctaSubtext } from "@/data/ctaButtons";

export default function CtaSection() {
  const [primary, ...rest] = ctaButtons;

  return (
    <section id="demo" className="relative overflow-hidden bg-dark text-white">
      {/* Gradient orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 30%, rgba(99,102,241,0.25), transparent 55%), radial-gradient(circle at 80% 70%, rgba(14,165,233,0.22), transparent 55%)",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="mx-auto max-w-3xl text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            {ctaHeading}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mx-auto mt-5 max-w-2xl text-base text-slate-300 sm:text-lg"
          >
            {ctaSubtext}
          </motion.p>

          {/* Primary CTA — dominant */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-10 flex flex-col items-center"
          >
            <Button href={primary.href} size="lg" fullWidthMobile>
              {primary.label}
            </Button>
            <p className="mt-3 text-xs text-slate-400 sm:text-sm">
              {primary.description}
            </p>
          </motion.div>

          {/* Secondary 3 CTAs — smaller, text-link style */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-10 sm:grid-cols-3"
          >
            {rest.map((btn) => (
              <Link
                key={btn.label}
                href={btn.href}
                className="group rounded-xl border border-white/10 bg-white/5 p-5 text-left transition-colors hover:border-indigo-400/40 hover:bg-white/10"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-white">
                    {btn.label}
                  </span>
                  <ArrowRight
                    size={16}
                    className="text-slate-400 transition-transform group-hover:translate-x-1 group-hover:text-white"
                  />
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {btn.description}
                </p>
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
