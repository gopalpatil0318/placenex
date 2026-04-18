"use client";

import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResponsiveTable from "@/components/ui/ResponsiveTable";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { replacements, replacementsHeading } from "@/data/replacements";

export default function WhatItReplaces() {
  return (
    <SectionWrapper bg="white">
      <ScrollReveal className="text-center">
        <SectionLabel>What It Replaces</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {replacementsHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Cancel the other subscriptions. One platform does it all.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={150} className="mt-12">
        <ResponsiveTable>
          <table className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
                  What You Use Today
                </th>
                <th className="w-12 py-4">
                  <span className="sr-only">becomes</span>
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
                  What Placenex Does Instead
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {replacements.map((row, i) => (
                <motion.tr
                  key={row.today}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                >
                  <td className="px-6 py-4 align-middle text-sm text-slate-500 line-through sm:text-base">
                    {row.today}
                  </td>
                  <td className="w-12 py-4 text-center align-middle">
                    <ArrowRight
                      size={18}
                      className="mx-auto text-indigo-400"
                    />
                  </td>
                  <td className="px-6 py-4 align-middle text-sm font-medium text-slate-900 sm:text-base">
                    {row.placenex}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </ResponsiveTable>
      </ScrollReveal>
    </SectionWrapper>
  );
}
