"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronDown } from "lucide-react";

interface FeatureAccordionProps {
  children: React.ReactNode;
  label?: string;
}

export default function FeatureAccordion({
  children,
  label = "See all features",
}: Readonly<FeatureAccordionProps>) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-8">
      {/* Desktop: always visible */}
      <div className="hidden md:block">{children}</div>

      {/* Mobile: collapsible */}
      <div className="md:hidden">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-50"
        >
          <span>{open ? "Hide features" : label}</span>
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="inline-flex"
          >
            <ChevronDown size={18} />
          </motion.span>
        </button>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="content"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25, ease: "easeOut" as const }}
              className="overflow-hidden"
            >
              <div className="pt-4">{children}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
