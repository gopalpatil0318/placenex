"use client";

import { motion } from "motion/react";
import { Check, X } from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ResponsiveTable from "@/components/ui/ResponsiveTable";
import ScrollReveal from "@/components/ui/ScrollReveal";
import {
  comparison,
  comparisonHeading,
  comparisonColumns,
} from "@/data/comparison";

interface CellProps {
  value: string;
}

function Cell({ value }: Readonly<CellProps>) {
  if (value === "✅") {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <Check size={16} strokeWidth={3} />
      </span>
    );
  }
  if (value === "❌") {
    return (
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-red-100 text-red-500">
        <X size={16} strokeWidth={3} />
      </span>
    );
  }
  return (
    <span className="text-xs font-semibold text-amber-600 sm:text-sm">
      {value}
    </span>
  );
}

export default function Comparison() {
  return (
    <SectionWrapper bg="slate">
      <ScrollReveal className="text-center">
        <SectionLabel>Compare</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {comparisonHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Side-by-side with spreadsheets and generic portals.
        </p>
      </ScrollReveal>

      <ScrollReveal delay={150} className="mt-12">
        <ResponsiveTable>
          <table className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <thead>
              <tr className="bg-slate-100">
                <th className="px-6 py-4 text-left text-sm font-semibold uppercase tracking-wider text-slate-700">
                  {comparisonColumns[0]}
                </th>
                <th className="bg-indigo-50 px-4 py-4 text-center text-sm font-semibold uppercase tracking-wider text-indigo-700">
                  {comparisonColumns[1]}
                </th>
                <th className="px-4 py-4 text-center text-sm font-semibold uppercase tracking-wider text-slate-600">
                  {comparisonColumns[2]}
                </th>
                <th className="px-4 py-4 text-center text-sm font-semibold uppercase tracking-wider text-slate-600">
                  {comparisonColumns[3]}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {comparison.map((row, i) => (
                <motion.tr
                  key={row.need}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.3, delay: i * 0.04 }}
                >
                  <td className="px-6 py-4 align-middle text-sm font-medium text-slate-900 sm:text-base">
                    {row.need}
                  </td>
                  <td className="bg-indigo-50/50 px-4 py-4 text-center align-middle">
                    <Cell value={row.placenex} />
                  </td>
                  <td className="px-4 py-4 text-center align-middle">
                    <Cell value={row.excelWhatsapp} />
                  </td>
                  <td className="px-4 py-4 text-center align-middle">
                    <Cell value={row.otherPortals} />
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
