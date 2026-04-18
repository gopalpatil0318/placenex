"use client";

import { motion } from "motion/react";
import { Check } from "lucide-react";
import FeatureAccordion from "@/components/features/FeatureAccordion";

interface FeatureSectionProps {
  id: string;
  title: string;
  narrative?: string;
  features: readonly string[];
  index: number;
  extra?: React.ReactNode;
}

export default function FeatureSection({
  id,
  title,
  narrative,
  features,
  index,
  extra,
}: Readonly<FeatureSectionProps>) {
  const paragraphs = narrative?.split("\n\n") ?? [];

  return (
    <section
      id={id}
      className="scroll-mt-24 border-b border-slate-100 py-16 first:pt-0 last:border-b-0 lg:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-6 flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600">
            {String(index + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-gradient-to-r from-indigo-200 to-transparent" />
        </div>

        <h2 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
          {title}
        </h2>

        {paragraphs.length > 0 && (
          <div className="mt-5 space-y-4">
            {paragraphs.map((p) => (
              <p
                key={p.slice(0, 40)}
                className="text-base leading-relaxed text-slate-600 sm:text-lg"
              >
                {p}
              </p>
            ))}
          </div>
        )}

        {extra && <div className="mt-8">{extra}</div>}

        {features.length > 0 && (
          <FeatureAccordion>
            <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {features.map((feature) => (
                <li
                  key={feature}
                  className="flex gap-3 rounded-xl border border-slate-100 bg-white p-4 transition-colors hover:border-indigo-200 hover:bg-indigo-50/30"
                >
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  <span className="text-sm leading-relaxed text-slate-700">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </FeatureAccordion>
        )}
      </motion.div>
    </section>
  );
}
