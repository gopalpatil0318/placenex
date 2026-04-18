"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import * as LucideIcons from "lucide-react";
import SectionWrapper from "@/components/ui/SectionWrapper";
import SectionLabel from "@/components/ui/SectionLabel";
import ScrollReveal from "@/components/ui/ScrollReveal";
import { howItWorksHeading, howItWorksSteps } from "@/data/howItWorks";

type IconMap = Record<string, React.ComponentType<{ size?: number; className?: string }>>;
const icons = LucideIcons as unknown as IconMap;

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 80%", "end 60%"],
  });
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <SectionWrapper bg="slate">
      <ScrollReveal className="text-center">
        <SectionLabel>How It Works</SectionLabel>
        <h2 className="mt-4 text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
          {howItWorksHeading}
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-base text-slate-600 sm:text-lg">
          Three steps from messy spreadsheets to a fully automated placement cell.
        </p>
      </ScrollReveal>

      <div ref={sectionRef} className="relative mt-16">
        {/* Desktop SVG connector */}
        <svg
          className="absolute left-0 top-12 hidden w-full md:block"
          height="2"
          viewBox="0 0 1000 2"
          preserveAspectRatio="none"
          aria-hidden
        >
          <motion.line
            x1="15%"
            y1="1"
            x2="85%"
            y2="1"
            stroke="#6366f1"
            strokeWidth="2"
            strokeDasharray="6 6"
            style={{ pathLength }}
          />
        </svg>

        <div className="relative grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-8">
          {howItWorksSteps.map((step, i) => {
            const Icon = icons[step.icon] ?? LucideIcons.Circle;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.6, delay: i * 0.2 }}
                className="relative text-center"
              >
                {/* Step number circle */}
                <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-slate-200 bg-white shadow-lg shadow-indigo-500/10">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-sky-500 text-white">
                    <Icon size={28} />
                  </div>
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-foreground text-xs font-bold text-white">
                    {step.step}
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-bold text-foreground sm:text-2xl">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
                  {step.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </SectionWrapper>
  );
}
