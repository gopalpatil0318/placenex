"use client";

import { motion } from "motion/react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResponsiveTable from "@/components/ui/ResponsiveTable";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  painPoints,
  painPointsHeading,
  painPointsIntro,
  painPointsCloser,
} from "@/data/painPoints";

export default function PainPoints() {
  return (
    <SectionWrapper bg="white">
      <ScrollReveal className="text-center">
        <SectionLabel>The Problem</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {painPointsHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base text-slate-600 sm:text-lg">
          {painPointsIntro}
        </p>
      </ScrollReveal>

      <ScrollReveal delay={150} className="mt-12">
        <ResponsiveTable>
          <table className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
                  The Problem
                </th>
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
                  What Happens
                </th>
              </tr>
            </thead>
            <tbody>
              {painPoints.map((row, i) => (
                <motion.tr
                  key={row.problem}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className={i % 2 === 0 ? "bg-white" : "bg-slate-50/50"}
                >
                  <td className="px-6 py-4 align-top text-sm font-medium text-slate-900 sm:text-base">
                    {row.problem}
                  </td>
                  <td className="px-6 py-4 align-top text-sm text-slate-600 sm:text-base">
                    {row.whatHappens}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </ResponsiveTable>
      </ScrollReveal>

      <ScrollReveal delay={300} className="mt-10 text-center">
        <p className="text-xl font-bold text-foreground sm:text-2xl">
          {painPointsCloser}
        </p>
      </ScrollReveal>
    </SectionWrapper>
  );
}
