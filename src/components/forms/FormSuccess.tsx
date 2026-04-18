"use client";

import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

interface FormSuccessProps {
  title?: string;
  message?: string;
  resetLabel?: string;
  onReset?: () => void;
}

export default function FormSuccess({
  title = "Thank you!",
  message = "We'll reply to hello@placenex.in within 24 hours.",
  resetLabel = "Send another message",
  onReset,
}: Readonly<FormSuccessProps>) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" as const }}
      className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50 to-white p-8 text-center sm:p-12"
      role="status"
      aria-live="polite"
    >
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
        <CheckCircle2 size={28} strokeWidth={2.2} aria-hidden="true" />
      </div>
      <h3 className="mt-5 text-2xl font-bold tracking-tight text-foreground">
        {title}
      </h3>
      <p className="mx-auto mt-3 max-w-md text-base text-slate-600">
        {message}
      </p>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center justify-center rounded-lg border-2 border-indigo-600 px-5 py-2.5 text-sm font-semibold text-indigo-600 transition-colors hover:bg-indigo-600 hover:text-white"
        >
          {resetLabel}
        </button>
      )}
    </motion.div>
  );
}
