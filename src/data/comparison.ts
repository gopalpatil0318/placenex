export interface ComparisonRow {
  need: string;
  placenex: string;
  excelWhatsapp: string;
  otherPortals: string;
}

export const comparisonHeading = "How Placenex Compares";

export const comparisonColumns = [
  "What Your College Needs",
  "Placenex",
  "Excel + WhatsApp",
  "Other Portals",
] as const;

export const comparison: ComparisonRow[] = [
  {
    need: "Full placement lifecycle (apply → offer → joining)",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "Partial",
  },
  {
    need: "Auto eligibility check per job",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Dream / Super Dream tier policies",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Auto-withdrawal when student accepts offer",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Waitlist with auto-promotion",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Offer expiry + auto-reopen",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Multi-round selection with auto-results",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Training + Placement together",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "NAAC/AICTE-ready audit trail",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Bulk operations for everything",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "Limited",
  },
  {
    need: "Skill-based job matching with match percentages",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
  {
    need: "Off-campus self-reporting by students",
    placenex: "✅",
    excelWhatsapp: "❌",
    otherPortals: "❌",
  },
];
