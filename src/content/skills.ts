export type SkillGroup = { title: string; skills: string[] };

// Only what the site shows in use: each skill should appear in a project or role above it.
// Add a skill when the project that uses it ships.
export const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Java"] },
  { title: "Frontend", skills: ["React", "Next.js", "Three.js", "Tailwind CSS", "HTML", "CSS"] },
  { title: "Backend", skills: ["Node.js", "Express", "Spring Boot"] },
  { title: "Databases", skills: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Supabase"] },
  { title: "Hosting", skills: ["Vercel", "Netlify"] },
  { title: "Testing", skills: ["Vitest"] },
  { title: "Payments", skills: ["Paystack", "Flutterwave"] },
  { title: "Tools", skills: ["Git", "GitHub", "Vite", "Postman"] },
];
