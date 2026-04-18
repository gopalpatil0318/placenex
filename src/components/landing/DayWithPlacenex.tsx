"use client";

import { motion } from "motion/react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResponsiveTable from "@/components/ui/ResponsiveTable";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { dayScenario, dayScenarioHeading } from "@/data/dayScenario";

export default function DayWithPlacenex() {
  return (
    <SectionWrapper bg="slate">
      <ScrollReveal className="text-center">
        <SectionLabel>A Day with Placenex</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {dayScenarioHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          A real TPO's day — side by side. The difference is the point.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={150} className="mt-12">
        <ResponsiveTable>
          <table className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <thead>
              <tr className="bg-white">
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-600 sm:px-6">
                  Time
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-red-600 sm:px-6">
                  Without Placenex
                </th>
                <th className="px-4 py-4 text-left text-xs font-semibold uppercase tracking-wider text-emerald-600 sm:px-6">
                  With Placenex
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {dayScenario.map((row, i) => (
                <motion.tr
                  key={row.time}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <td className="px-4 py-6 align-top sm:px-6">
                    <span className="inline-block whitespace-nowrap rounded-full bg-indigo-100 px-3 py-1 text-xs font-bold text-indigo-700 sm:text-sm">
                      {row.time}
                    </span>
                  </td>
                  <td className="bg-red-50/60 px-4 py-6 align-top text-sm leading-relaxed text-red-900/80 sm:px-6 sm:text-base">
                    {row.without}
                  </td>
                  <td className="bg-emerald-50/60 px-4 py-6 align-top text-sm leading-relaxed text-emerald-900/90 sm:px-6 sm:text-base">
                    {row.withPlacenex}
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
