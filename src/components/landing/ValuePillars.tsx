"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import * as LucideIcons from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import Button from "@/components/ui/Button";
import { pillars, pillarsHeading } from "@/data/pillars";

type IconMap = Record<string, React.ComponentType<{ size?: number; className?: string }>>;
const icons = LucideIcons as unknown as IconMap;

export default function ValuePillars() {
  return (
    <SectionWrapper bg="white">
      <ScrollReveal className="text-center">
        <SectionLabel>What We Do</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {pillarsHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Five pillars that replace spreadsheets, WhatsApp, phone calls — and a
          lot of late nights.
        </p>
      </ScrollReveal>

      <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
        {pillars.map((pillar, i) => {
          const Icon = icons[pillar.icon] ?? LucideIcons.Circle;
          const isLast = i === pillars.length - 1;
          return (
            <motion.div
              key={pillar.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.15 }}
              className={`group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-8 transition-all duration-300 hover:-translate-y-2 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-500/10 ${isLast ? "md:col-span-2" : ""}`}
            >
              <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-100">
                <Icon size={28} />
              </div>

              <h3 className="mt-5 text-xl font-bold text-foreground sm:text-2xl">
                {pillar.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                {pillar.description}
              </p>

              <p className="mt-3 text-sm italic text-slate-600">
                {pillar.closer}
              </p>

              <Link
                href={pillar.linkHref}
                className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700"
              >
                {pillar.linkText.replace(/\s*→\s*$/, "")}
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>
            </motion.div>
          );
        })}
      </div>

      <ScrollReveal delay={200} className="mt-14 flex justify-center">
        <Button href="/demo" size="lg" fullWidthMobile>
          Book a Free Demo
        </Button>
      </ScrollReveal>
    </SectionWrapper>
  );
}
