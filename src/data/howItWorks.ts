export interface Step {
  step: number;
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export const howItWorksHeading = "How It Works";

export const howItWorksSteps: Step[] = [
  {
    step: 1,
    title: "Set Up Once",
    description:
      "College creates departments, adds companies, sets eligibility rules and placement policies. Students build and verify their profiles.",
    icon: "Settings",
  },
  {
    step: 2,
    title: "Run Drives Automatically",
    description:
      "Post a job → eligible students see it → they apply → run selection rounds → process results (one click) → create offers → students accept/decline → waitlist fills automatically.",
    icon: "Zap",
  },
  {
    step: 3,
    title: "Track Everything",
    description:
      "Real-time dashboards, NAAC-ready audit trail, package reports, department-wise analytics — always up to date. No manual reports.",
    icon: "BarChart3",
  },
];
