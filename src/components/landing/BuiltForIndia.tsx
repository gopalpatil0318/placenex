"use client";

import { motion } from "motion/react";
import * as LucideIcons from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { builtForIndia, builtForIndiaHeading } from "@/data/builtForIndia";

type IconMap = Record<string, React.ComponentType<{ size?: number; className?: string }>>;
const icons = LucideIcons as unknown as IconMap;

export default function BuiltForIndia() {
  return (
    <SectionWrapper bg="white">
      <ScrollReveal className="text-center">
        <SectionLabel>Built for India</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {builtForIndiaHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Not a generic ATS. Built for the way Indian placement cells run.
        </p>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {builtForIndia.map((item, i) => {
          const Icon = icons[item.icon] ?? LucideIcons.Circle;
          return (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.08 }}
              className="flex gap-4 rounded-xl border border-transparent p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-slate-200 hover:bg-slate-50 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0"
            >
              <div className="shrink-0">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-white shadow-lg shadow-indigo-500/20">
                  <Icon size={22} />
                </div>
              </div>
              <div>
                <h3 className="text-lg font-bold text-foreground">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {item.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
