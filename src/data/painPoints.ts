export interface PainPoint {
  problem: string;
  whatHappens: string;
}

export const painPointsHeading = "Every College in India Faces the Same Problem";

export const painPointsIntro =
  "Whether you're in Pune, Chennai, Delhi, or Ahmedabad — your placement cell runs on spreadsheets, WhatsApp groups, and phone calls.";

export const painPointsCloser =
  "Placenex solves every one of these. One platform. Fully automated.";

export const painPoints: PainPoint[] = [
  {
    problem: "No centralized student data",
    whatHappens:
      "TPO checks 5 different Excel files to find one student's details",
  },
  {
    problem: "Eligibility checked manually",
    whatHappens:
      "Days spent making lists of eligible students for every company drive",
  },
  {
    problem: "No offer tracking",
    whatHappens:
      "Students hold multiple offers, deadlines pass, nobody follows up",
  },
  {
    problem: "Placed students re-apply",
    whatHappens:
      "No system to block them — TPO catches it only after company complains",
  },
  {
    problem: "NAAC preparation panic",
    whatHappens:
      "2 weeks spent collecting records from different people's laptops",
  },
  {
    problem: "Students uninformed",
    whatHappens:
      '"Sir, I didn\'t know about this drive" — heard 50 times every season',
  },
  {
    problem: "Training data disconnected",
    whatHappens:
      "Attendance in one register, enrollment in another, no link to placements",
  },
];
