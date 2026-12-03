export type SkillGroup = { title: string; skills: string[] };

export const skillGroups: SkillGroup[] = [
  { title: "Languages", skills: ["TypeScript", "JavaScript", "Java", "Python", "PHP"] },
  { title: "Frontend", skills: ["React", "Next.js", "Vue.js", "Three.js", "Tailwind CSS", "HTML", "CSS"] },
  { title: "Backend", skills: ["Node.js", "Nest.js", "Express", "Spring Boot", "Laravel"] },
  { title: "Databases", skills: ["PostgreSQL", "SQL Server", "MySQL", "MongoDB", "Supabase"] },
  { title: "DevOps & hosting", skills: ["Docker", "Vercel", "Netlify", "Render", "Neon"] },
  { title: "Testing", skills: ["Jest", "Vitest", "Pest", "JUnit", "Playwright"] },
  { title: "Payments", skills: ["Paystack", "Flutterwave"] },
  { title: "Tools", skills: ["Git", "GitHub", "Vite", "Postman", "Swagger"] },
];
