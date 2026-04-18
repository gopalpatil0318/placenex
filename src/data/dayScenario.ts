export interface DayRow {
  time: string;
  without: string;
  withPlacenex: string;
}

export const dayScenarioHeading = "What a Typical Day Looks Like";

export const dayScenario: DayRow[] = [
  {
    time: "9:00 AM",
    without:
      "Open Excel to check which students are eligible for today's Infosys drive. Cross-check CGPA, backlogs, department. Takes 2 hours.",
    withPlacenex:
      "Post the job. System auto-filters 380 eligible students out of 2,000. Students notified instantly. Done in 5 minutes.",
  },
  {
    time: "11:00 AM",
    without:
      "WhatsApp message to student groups about the drive. Half the students don't see it.",
    withPlacenex:
      "Already done. Every eligible student already has a notification.",
  },
  {
    time: "12:00 PM",
    without:
      "Aptitude round done. Manually enter results in Excel for 200 students. Update status for each one.",
    withPlacenex:
      'Upload results in bulk. Click "Process Round." Failed students auto-rejected. Passed students auto-advanced. 30 seconds.',
  },
  {
    time: "2:00 PM",
    without:
      "HOD calls asking for their department's placement numbers. Open 3 files in Excel, copy-paste, calculate.",
    withPlacenex:
      "HOD opens their dashboard. Sees their department's numbers in real-time. Doesn't need to call.",
  },
  {
    time: "3:00 PM",
    without:
      "A student declines their offer. Manually find the waitlisted student, call them, create a new offer.",
    withPlacenex:
      "System auto-promotes the next waitlisted student, sends notification, position status updated. Already done before you knew about the decline.",
  },
  {
    time: "5:00 PM",
    without:
      'Principal asks "what\'s our placement percentage this year?" Spend 30 minutes making a summary.',
    withPlacenex: "Open dashboard. Show the screen. 5 seconds.",
  },
];
