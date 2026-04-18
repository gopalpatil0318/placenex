export interface TeamRole {
  role: string;
  access: string;
}

export const teamRoles: TeamRole[] = [
  {
    role: "College Admin",
    access: "Everything — settings, data, all actions",
  },
  {
    role: "TPO",
    access: "Jobs, placements, students, analytics",
  },
  {
    role: "HOD",
    access: "Own department's students, verifications, results",
  },
  {
    role: "TPC",
    access: "Training programs, enrollment, feedback",
  },
  {
    role: "Teacher",
    access: "View students, mark attendance",
  },
];
