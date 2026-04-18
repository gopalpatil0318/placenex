"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  Users,
  Briefcase,
  CheckCircle,
  BarChart3,
  GraduationCap,
} from "lucide-react";
import Button from "@/components/ui/Button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.1, ease: "easeOut" as const },
  }),
};

export default function Hero() {
  const reduce = useReducedMotion();
  const initial = reduce ? false : "hidden";
  const animate = reduce ? undefined : "visible";
  return (
    <section className="relative overflow-hidden bg-white">
      {/* Gradient orbs */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 20% 40%, rgba(99,102,241,0.10), transparent 55%), radial-gradient(circle at 80% 20%, rgba(14,165,233,0.10), transparent 55%)",
        }}
      />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 pt-20 pb-24 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:pt-28 lg:pb-32">
        {/* Text column */}
        <div className="text-center lg:text-left">
          <motion.div
            custom={0}
            initial={initial}
            animate={animate}
            variants={fadeUp}
            className="mb-5 inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-600"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-indigo-500"></span>
            <span>Training &amp; Placement, Simplified</span>
          </motion.div>

          <motion.h1
            custom={1}
            initial={initial}
            animate={animate}
            variants={fadeUp}
            className="text-4xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            One Platform for Your Entire{" "}
            <span className="bg-gradient-to-r from-indigo-500 to-sky-500 bg-clip-text text-transparent">
              Training &amp; Placement Cell
            </span>
          </motion.h1>

          <motion.p
            custom={2}
            initial={initial}
            animate={animate}
            variants={fadeUp}
            className="mt-6 text-lg leading-relaxed text-slate-600 sm:text-xl"
          >
            Student profiles. Training programs. Job drives. Selections. Offers.
            Compliance. All automated. All in one place.
          </motion.p>

          <motion.p
            custom={3}
            initial={initial}
            animate={animate}
            variants={fadeUp}
            className="mt-4 text-sm text-slate-600"
          >
            Engineering | Diploma | MBA | Polytechnic | Pharmacy | Medical |
            Degree — works for every college with a placement cell.
          </motion.p>

          <motion.div
            custom={4}
            initial={initial}
            animate={animate}
            variants={fadeUp}
            className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <Button href="/demo" size="lg" fullWidthMobile>
              Book a Free Demo
            </Button>
            <Button href="/features" size="lg" variant="secondary" fullWidthMobile>
              See All Features
            </Button>
          </motion.div>
        </div>

        {/* Visual column — icon composition mockup */}
        <motion.div
          initial={reduce ? false : { opacity: 0, scale: 0.95 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" as const }}
          role="img"
          aria-label="Placement dashboard preview — student count, active drives, placement percentage, and live placement funnel from Applied to Accepted."
          className="relative mx-auto w-full max-w-lg lg:max-w-none"
        >
          <HeroMockup />
        </motion.div>
      </div>
    </section>
  );
}

function HeroMockup() {
  return (
    <div className="relative">
      {/* Main dashboard card */}
      <div className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl shadow-indigo-500/10">
        {/* Browser chrome */}
        <div className="mb-4 flex items-center gap-1.5">
          <span className="h-3 w-3 rounded-full bg-red-300" />
          <span className="h-3 w-3 rounded-full bg-yellow-300" />
          <span className="h-3 w-3 rounded-full bg-green-300" />
          <div className="ml-4 flex-1 rounded-md bg-slate-100 px-3 py-1 text-xs text-slate-400">
            placenex.in/dashboard
          </div>
        </div>

        {/* Stat row */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard icon={Users} label="Students" value="2,048" color="indigo" />
          <StatCard
            icon={Briefcase}
            label="Active Drives"
            value="14"
            color="sky"
          />
          <StatCard
            icon={CheckCircle}
            label="Placed"
            value="87%"
            color="emerald"
          />
        </div>

        {/* Funnel chart mock */}
        <div className="mt-4 rounded-xl border border-slate-100 bg-slate-50 p-4">
          <div className="mb-3 flex items-center justify-between">
            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
              <BarChart3 size={16} className="text-indigo-500" />
              Placement Funnel
            </div>
            <span className="text-xs text-slate-400">Live</span>
          </div>
          <div className="space-y-2">
            {[
              { label: "Applied", width: "100%", color: "bg-indigo-200" },
              { label: "Shortlisted", width: "72%", color: "bg-indigo-300" },
              { label: "Selected", width: "48%", color: "bg-indigo-400" },
              { label: "Offered", width: "31%", color: "bg-indigo-500" },
              { label: "Accepted", width: "27%", color: "bg-indigo-600" },
            ].map((row) => (
              <div key={row.label} className="flex items-center gap-3">
                <span className="w-20 text-xs text-slate-500">{row.label}</span>
                <div className="flex-1 overflow-hidden rounded-full bg-slate-200/70">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: row.width }}
                    transition={{ duration: 1, delay: 1, ease: "easeOut" as const }}
                    className={`h-2 ${row.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Floating card 1 */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1 }}
        aria-hidden="true"
        className="absolute -left-6 -bottom-6 hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:-left-8 sm:-bottom-8 sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
            <CheckCircle size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-500">Round processed</p>
            <p className="text-sm font-semibold text-slate-900">
              200 students · 30s
            </p>
          </div>
        </div>
      </motion.div>

      {/* Floating card 2 */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 1.2 }}
        aria-hidden="true"
        className="absolute -right-4 -top-6 hidden rounded-xl border border-slate-200 bg-white p-4 shadow-xl sm:-right-6 sm:-top-8 sm:block"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-100 text-indigo-600">
            <GraduationCap size={20} />
          </div>
          <div>
            <p className="text-xs text-slate-500">Auto-promoted</p>
            <p className="text-sm font-semibold text-slate-900">
              Waitlist #1 → Offer
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color,
}: Readonly<{
  icon: React.ElementType;
  label: string;
  value: string;
  color: "indigo" | "sky" | "emerald";
}>) {
  const palette = {
    indigo: "bg-indigo-50 text-indigo-600",
    sky: "bg-sky-50 text-sky-600",
    emerald: "bg-emerald-50 text-emerald-600",
  } as const;
  return (
    <div className="rounded-xl border border-slate-100 bg-white p-3">
      <div
        className={`mb-2 inline-flex h-8 w-8 items-center justify-center rounded-lg ${palette[color]}`}
      >
        <Icon size={16} />
      </div>
      <p className="text-xs text-slate-500">{label}</p>
      <p className="text-lg font-bold text-slate-900">{value}</p>
    </div>
  );
}
