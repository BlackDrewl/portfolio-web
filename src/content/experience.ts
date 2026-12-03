export type Role = {
  title: string;
  org: string;
  period: string;
  points: string[];
};

export const about =
  "Full-stack developer with hands-on experience from internships, freelance projects and industrial training at Accion Microfinance Bank. I build responsive interfaces in React, Next.js and TypeScript, and backends in Node.js, Express and Java (Spring Boot) on PostgreSQL, SQL Server, MySQL and MongoDB.";

// Accion is bank work: keep it to what the CV says, with no links.
export const roles: Role[] = [
  {
    title: "Industrial trainee",
    org: "Accion Microfinance Bank",
    period: "Jun 2026 – Feb 2027",
    points: [
      "Building a digital growth platform in Next.js for a team of 10+, where supervisors set targets for Digital Growth Officers and officers track their progress.",
      "Building the Next.js frontend and API integration for an internal credit check platform that lets staff query credit bureau APIs.",
      "Built mock Java backend services, REST endpoints and PostgreSQL / SQL Server databases to support frontend work and testing.",
    ],
  },
  {
    title: "Web developer",
    org: "Freelance",
    period: "Feb 2025 – present",
    points: [
      "Building the Rhema Chapel Lekki website, with sermon, events and online giving pages.",
      "Designed and built the T&T Music Academy website: class schedules, lesson booking, a shop for classes and learning materials, and contact forms.",
      "Built a dedicated section of the T&T site for Zgold Ministries.",
    ],
  },
  {
    title: "Full-stack developer intern",
    org: "Yattir Consultancy",
    period: "Mar – Jun 2026",
    points: [
      "Built and deployed 2 websites and 1 web application, choosing the stack, structure and hosting.",
      "Found and fixed incorrect calls from the Node.js layer to Java backend APIs that were causing intermittent failures.",
      "Worked across the frontend (React) and backend (Node.js, Express, Java, MongoDB).",
    ],
  },
  {
    title: "Frontend developer intern",
    org: "NomiWorld",
    period: "Mar – Jun 2025",
    points: [
      "Built responsive, cross-device interfaces in React and TypeScript.",
      "Integrated airtime and data APIs for real-time purchases, showing each transaction's backend state accurately in the UI.",
    ],
  },
  {
    title: "Full-stack developer intern",
    org: "Design Synergies",
    period: "Jan – Mar 2025",
    points: [
      "Built and shipped 4 websites end to end, with backend work on payments and user data.",
      "Built a Paystack integration with Java backend services, tested end to end and ready for live transactions.",
      "Managed the database operations behind transaction processing.",
    ],
  },
];

export const education = { school: "University of Ibadan", degree: "B.Sc. Computer Science" };
