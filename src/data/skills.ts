import type { SkillCategory } from "@/types/content";

const dataNote = "Building this through the TS Academy Data Analysis Program (in progress).";

export const skillCategories: SkillCategory[] = [
  {
    id: "core-web",
    label: "Languages & Core Web",
    shortLabel: "Core Web",
    skills: [
      { name: "JavaScript", description: "The programming language of the web, running in browsers and on servers." },
      { name: "TypeScript", description: "JavaScript with static types, catching errors before code runs." },
      {
        name: "Python",
        description: "A general-purpose language used for scripting, automation and data work.",
        note: "Certified in Python Programming (2025) and teaches it as a private tutor.",
      },
      { name: "HTML5", description: "The markup language that structures every web page." },
      { name: "CSS3", description: "The language that styles and lays out web pages." },
    ],
  },
  {
    id: "frameworks",
    label: "Frameworks & Styling",
    shortLabel: "Frameworks",
    skills: [
      { name: "React", description: "A library for building user interfaces from reusable components." },
      { name: "Next.js", description: "A React framework for full-stack web apps with routing and server rendering." },
      { name: "Tailwind CSS", description: "A utility-first CSS framework for building designs directly in markup." },
      { name: "Responsive Web Design", description: "Building layouts that adapt to phones, tablets and desktops." },
    ],
  },
  {
    id: "backend",
    label: "Backend & Databases",
    shortLabel: "Backend",
    skills: [
      { name: "REST APIs", description: "HTTP endpoints that let the frontend read and change server data." },
      { name: "PostgreSQL", description: "A powerful open-source relational database." },
      { name: "Supabase", description: "A backend platform built on PostgreSQL, with auth and storage." },
      { name: "Neon", description: "A serverless PostgreSQL hosting platform." },
      { name: "Prisma ORM", description: "A type-safe toolkit for querying databases from TypeScript." },
    ],
  },
  {
    id: "security",
    label: "Authentication & Validation",
    shortLabel: "Auth",
    skills: [
      { name: "JWT", description: "JSON Web Tokens, a standard for securely passing login sessions." },
      { name: "bcrypt", description: "A password-hashing algorithm, so passwords are never stored in plain text." },
      { name: "Role-Based Access Control (RBAC)", description: "Granting permissions by role, such as admin, teacher or student." },
      { name: "Zod", description: "A TypeScript library for validating data and user input." },
    ],
  },
  {
    id: "data",
    label: "Data Analysis & Visualization",
    shortLabel: "Data",
    skills: [
      { name: "SQL", description: "The language for querying and analysing relational data.", note: dataNote },
      { name: "Microsoft Excel", description: "Spreadsheets for organising, analysing and charting data.", note: dataNote },
      { name: "Power BI", description: "Microsoft's tool for interactive dashboards and reports.", note: dataNote },
      { name: "Python (Pandas)", description: "A Python library for cleaning and analysing tabular data.", note: dataNote },
    ],
  },
  {
    id: "tools",
    label: "Tools, Deployment & SEO",
    shortLabel: "Tools",
    skills: [
      { name: "Git", description: "Version control for tracking every change to a codebase." },
      { name: "GitHub", description: "A platform for hosting Git repositories and collaborating on code." },
      { name: "Vercel", description: "A cloud platform for deploying and hosting web applications." },
      { name: "Google Search Console", description: "Google's tool for monitoring how a site is indexed and found." },
      { name: "On-Page SEO", description: "Optimizing pages so search engines understand and rank them." },
      { name: "Website Optimization", description: "Improving load speed, responsiveness and overall site health." },
    ],
  },
  {
    id: "productivity",
    label: "Productivity Software",
    shortLabel: "Productivity",
    skills: [
      { name: "Microsoft Word", description: "Document creation and formatting." },
      { name: "Microsoft PowerPoint", description: "Presentations and slide design." },
      { name: "Google Drive", description: "Cloud file storage and collaboration." },
      { name: "Outlook", description: "Email and calendar management." },
      { name: "Zoom", description: "Video meetings and remote collaboration." },
    ],
  },
];
