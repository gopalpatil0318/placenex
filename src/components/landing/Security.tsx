"use client";

import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { securityItems, securityHeading } from "@/data/security";

type IconMap = Record<string, React.ComponentType<{ size?: number; className?: string }>>;
const icons = LucideIcons as unknown as IconMap;

export default function Security() {
  return (
    <SectionWrapper bg="slate">
      <ScrollReveal className="text-center">
        <SectionLabel>Security</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {securityHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Your college's data stays yours. Every action is logged. Every student
          is protected.
        </p>
      </ScrollReveal>

      <div className="mx-auto mt-12 max-w-3xl space-y-3">
        {securityItems.map((item, i) => {
          const Icon = icons[item.icon] ?? LucideIcons.ShieldCheck;
          return (
            <motion.div
              key={item.text}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="flex items-start gap-4 rounded-xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                <Icon size={20} />
              </div>
              <p className="pt-1.5 text-sm leading-relaxed text-slate-700 sm:text-base">
                {item.text}
              </p>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
