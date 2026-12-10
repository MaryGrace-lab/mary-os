import type { Language, Profile } from "@/types/content";

export const profile: Profile = {
  name: "Mary Umoize",
  headline: "Full-Stack Web Developer",
  status: "Open to opportunities",
  location: "Benin City, Nigeria",
  email: "umoizemary@gmail.com",
  summary:
    "Full-Stack Web Developer with 3 years of hands-on experience building, deploying and maintaining web applications and digital solutions for organizations. Proficient in JavaScript, TypeScript, React, Next.js and Python, with expanding capabilities in data analysis using SQL, Excel, Power BI and Pandas. Proven ability to translate complex requirements into clean, reliable web applications that solve real-world business problems.",
  links: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/mary-umoize" },
    { label: "GitHub", href: "https://github.com/MaryGrace-lab" },
  ],
  specialisations: [
    "Full-stack web applications with Next.js, React and TypeScript",
    "Role-based portals with secure authentication and access control",
    "Relational database design with PostgreSQL and Prisma ORM",
    "Technical SEO, performance and mobile-first responsive design",
  ],
  strengths: [
    "Problem-Solving",
    "Analytical Thinking",
    "Cross-Functional Collaboration",
    "Technical Communication",
  ],
  interests: ["Artificial Intelligence", "Machine Learning", "Data Analysis"],
};

export const languages: Language[] = [
  { name: "English", level: "C1 (Advanced) · IELTS Academic overall band 7.0" },
  { name: "Italian", level: "Basic user (A1–A2)" },
];
