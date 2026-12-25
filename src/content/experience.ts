export type Role = {
  title: string;
  org: string;
  period: string;
  // Short: the detail lives on the Work section. Roles with no project card there can say a little more.
  line: string;
};

export const about =
  "I'm a Full-Stack Developer. For the past 2 years I've been building web applications end to end: internal tools for a bank's staff, websites for a church and a music academy, and payment flows with Paystack and Flutterwave. I like working across the whole stack, from the screen people tap on to the database behind it.";

// Accion is bank work: keep it to what the CV says, with no links.
export const roles: Role[] = [
  {
    title: "Full-stack developer (intern)",
    org: "Accion Microfinance Bank",
    period: "Jun 2026 – Jan 2027",
    line: "Internal Next.js tools for the bank's staff: a digital growth platform used by a team of 10+, and a credit check platform.",
  },
  {
    title: "Full-stack developer",
    org: "Design Synergies",
    period: "Oct 2026 – present",
    line: "The website for Rhema Chapel Lekki.",
  },
  {
    title: "Full-stack developer (intern)",
    org: "Yattir Consultancy",
    period: "Mar – Jun 2026",
    line: "Built and deployed 2 websites and 1 web application, making the calls on stack, structure and hosting. Built both the frontend (React) and the backend (Node.js, Express, Java, MongoDB), and fixed incorrect calls from the Node.js layer to Java backend APIs that were causing intermittent failures.",
  },
  {
    title: "Frontend developer (intern)",
    org: "NomiWorld",
    period: "Mar – Jun 2025",
    line: "Responsive React and TypeScript interfaces, with airtime and data APIs for real-time purchases.",
  },
  {
    title: "Full-stack developer (intern)",
    org: "Design Synergies",
    period: "Jan – Mar 2025",
    line: "Shipped 4 websites end to end, including a Paystack integration with Java backend services. Also built the T&T Music Academy site.",
  },
];

export const education = { school: "University of Ibadan", degree: "B.Sc. Computer Science" };
