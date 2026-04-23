export interface TeamRole {
  role: string;
  access: string;
}

export const teamRoles: TeamRole[] = [
  {
    role: "College Admin",
    access:
      "Full access to everything. Manages all users, permissions, departments, and settings. Cannot be locked out.",
  },
  {
    role: "TPO",
    access:
      "Sees all departments by default. Manages jobs, placements, students, companies, restrictions, policies, and analytics. Your admin can adjust what each TPO can access individually.",
  },
  {
    role: "HOD",
    access:
      "Sees only their assigned department(s). Manages their department's students, verifications, jobs, and placements. Admin can assign extra departments or change permissions per HOD.",
  },
  {
    role: "TPC",
    access:
      "Sees all departments by default. Handles jobs, training, applications, verifications, and notifications. Admin can restrict to specific departments or change permissions per TPC.",
  },
  {
    role: "Teacher",
    access:
      "Sees only their assigned department(s). Views students, manages training sessions and attendance, handles verifications. Admin can adjust access per Teacher.",
  },
];
