export interface Pillar {
  title: string;
  description: string;
  closer: string;
  icon: string; // Lucide icon name
  linkText: string;
  linkHref: string;
}

export const pillarsHeading = "What Placenex Does for Your College";

export const pillars: Pillar[] = [
  {
    title: "Automates Your Entire Placement Drive",
    description:
      "From job posting to final joining — every step runs automatically. Set eligibility criteria (CGPA, percentages, departments, backlogs, required skills with match thresholds) and the system filters students instantly. Run multi-round selections and process results in one click — failed students rejected, passed students advanced, final round pass becomes offer-ready. Create offers with deadlines — expired offers auto-reopen positions and the waitlist promotes the next student. When a student accepts, all their other applications withdraw automatically. Students can even self-report off-campus placements for your review.",
    closer: "Your TPO stops updating spreadsheets. The system does it.",
    icon: "RefreshCw",
    linkText: "See how placement automation works →",
    linkHref: "/features#placement-lifecycle",
  },
  {
    title: "Enforces Your Placement Policy — Zero Manual Work",
    description:
      "Define your rules (Dream company upgrades, maximum offers, withdrawal policies) and the system enforces them at every step. No student can bypass the rules. No TPO needs to remember them. Different batches can have different rules. If a student deserves an exception, they request an override — the admin reviews it — the decision is logged.",
    closer:
      "Fair for every student. Transparent for the college. Documented for auditors.",
    icon: "ShieldCheck",
    linkText: "See how policy enforcement works →",
    linkHref: "/features#policy-engine",
  },
  {
    title: "Training & Placement — Connected in One Platform",
    description:
      'Create training programs (aptitude, soft skills, coding, mock interviews). Track enrollment, session attendance, payments, completion — all linked to the student\'s placement profile. When a company asks "did this batch complete your pre-placement training?" — you answer in 2 clicks.',
    closer:
      "No more separate training registers. Training and placement data live together.",
    icon: "BookOpen",
    linkText: "See how training management works →",
    linkHref: "/features#training",
  },
  {
    title: "Always Audit-Ready — NAAC, AICTE, Management Updates",
    description:
      "Every action is logged — who did what, when, what changed. Tamper-proof. Searchable. Exportable. Plus: live dashboards with placement funnel, package analysis, department-wise reports, diversity stats, year-over-year trends. Management gets answers without asking the TPO.",
    closer: "NAAC committee asks for records? One click. Done.",
    icon: "BarChart3",
    linkText: "See analytics and compliance features →",
    linkHref: "/features#analytics",
  },
  {
    title: "Students Get Their Own Portal — TPO's Phone Stops Ringing",
    description:
      "Students build profiles, browse eligible jobs, apply in one click, track applications, accept offers, upload documents, enroll in training — all from their dashboard. They get automatic notifications for every event. An interview question bank grows every year from student contributions.",
    closer:
      "Students stop calling. Data stays complete. Placements run smoothly.",
    icon: "GraduationCap",
    linkText: "See the student experience →",
    linkHref: "/features#student-portal",
  },
];
