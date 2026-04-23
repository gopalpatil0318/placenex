export interface SecurityItem {
  text: string;
  icon: string; // Lucide icon name
}

export const securityHeading = "Your Data Is Safe";

export const securityItems: SecurityItem[] = [
  {
    text: "Each college gets its own isolated environment — no data mixing",
    icon: "Database",
  },
  {
    text: "Passwords and sensitive information encrypted",
    icon: "Lock",
  },
  {
    text: "Granular access control — 48 permissions across 7 areas, department scoping for HODs and Teachers, customizable per role and per individual user",
    icon: "Eye",
  },
  {
    text: "Every action logged with user identity — full accountability",
    icon: "FileText",
  },
  {
    text: "Student personal data (Aadhaar, etc.) masked in logs automatically",
    icon: "ShieldCheck",
  },
];
