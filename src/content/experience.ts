export type Role = {
  title: string;
  org: string;
  period: string;
  // One line: the detail lives on the Work section, so this stays a quick scan.
  line: string;
};

export const about =
  "Full-stack developer with hands-on experience from internships, freelance projects and industrial training at Accion Microfinance Bank. I build responsive interfaces in React, Next.js and TypeScript, and backends in Node.js, Express and Java (Spring Boot) on PostgreSQL, SQL Server, MySQL and MongoDB.";

// Accion is bank work: keep it to what the CV says, with no links.
export const roles: Role[] = [
  {
    title: "Industrial trainee",
    org: "Accion Microfinance Bank",
    period: "Jun 2026 – Jan 2027",
    line: "Internal Next.js tools for the bank's staff: a digital growth platform used by a team of 10+, and a credit check platform.",
  },
  {
    title: "Web developer",
    org: "Freelance",
    period: "Feb 2025 – present",
    line: "Websites for Rhema Chapel Lekki and T&T Music Academy, including a section for Zgold Ministries.",
  },
  {
    title: "Full-stack developer intern",
    org: "Yattir Consultancy",
    period: "Mar – Jun 2026",
    line: "Built and deployed 2 websites and 1 web app, and fixed intermittent failures between the Node.js layer and Java backend APIs.",
  },
  {
    title: "Frontend developer intern",
    org: "NomiWorld",
    period: "Mar – Jun 2025",
    line: "Responsive React and TypeScript interfaces, with airtime and data APIs for real-time purchases.",
  },
  {
    title: "Full-stack developer intern",
    org: "Design Synergies",
    period: "Jan – Mar 2025",
    line: "Shipped 4 websites end to end, including a Paystack integration with Java backend services.",
  },
];

export const education = { school: "University of Ibadan", degree: "B.Sc. Computer Science" };
