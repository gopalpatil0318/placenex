export interface IndiaItem {
  title: string;
  description: string;
  icon: string; // Lucide icon name
}

export const builtForIndiaHeading =
  "Built for How Indian Colleges Actually Work";

export const builtForIndia: IndiaItem[] = [
  {
    title: "Indian eligibility",
    description:
      "10th %, 12th %, Diploma %, CGPA, backlogs — the exact criteria your placement cell uses",
    icon: "CheckCircle",
  },
  {
    title: "Tier-based placements",
    description:
      "Dream / Super Dream / Regular — as practiced across India",
    icon: "Layers",
  },
  {
    title: "Every college type",
    description:
      "Engineering, Diploma, MBA, MCA, Pharmacy, Polytechnic, Medical, Degree",
    icon: "GraduationCap",
  },
  {
    title: "Indian team structure",
    description:
      "TPO, HOD, TPC, Teacher roles — HODs and Teachers see only their department, TPOs and TPCs see everything. 48 permissions, all adjustable per person.",
    icon: "Users",
  },
  {
    title: "PPO & External placements",
    description:
      "Off-campus hires and PPOs included in your placement numbers",
    icon: "Briefcase",
  },
  {
    title: "Pool campus drives",
    description:
      "Multi-college drives tracked alongside your own",
    icon: "Building2",
  },
  {
    title: "NAAC & AICTE ready",
    description: "Exportable reports for accreditation visits",
    icon: "FileCheck",
  },
  {
    title: "Category & diversity tracking",
    description:
      "Gender-wise, category-wise stats for compliance",
    icon: "PieChart",
  },
  {
    title: "Skill-based eligibility",
    description:
      "Required skills with match percentage thresholds — goes beyond CGPA and backlogs",
    icon: "Zap",
  },
];
