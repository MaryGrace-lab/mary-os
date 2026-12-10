import type { Project } from "@/types/content";

export const projects: Project[] = [
  {
    slug: "benedictine-academy",
    name: "The Benedictine Academy",
    world: "Education World",
    summary:
      "A full-stack school management portal with role-based dashboards for administrators, teachers, students and parents.",
    role: "Full-Stack Web Developer (Remote)",
    location: "Benin City, Nigeria",
    period: { start: "2025-01" },
    liveUrl: "https://thebenedictineacademyportal.com",
    image: {
      src: "/projects/benedictine-academy.jpg",
      alt: "Homepage of The Benedictine Academy website showing the 'Nurturing Minds, Building Character' hero section",
      width: 1904,
      height: 944,
    },
    highlights: [
      "Architected and deployed a full-stack school management portal featuring dedicated role-based dashboards and login flows for administrators, teachers, students and parents.",
      "Built an online admissions workflow, digital student result checker, and dynamic announcements/gallery management system using Next.js, React, TypeScript and Tailwind CSS.",
      "Engineered secure authentication, password hashing, Zod input validation and Role-Based Access Control (RBAC) backed by PostgreSQL, Supabase and Prisma ORM.",
      "Improved mobile responsiveness, page load performance and search engine visibility across desktop and mobile devices.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase",
      "Prisma ORM",
      "Zod",
      "Role-Based Access Control (RBAC)",
      "Responsive Web Design",
      "Website Optimization",
      "Git",
      "GitHub",
      "Vercel",
    ],
  },
  {
    slug: "the-lords-hour-ministry",
    name: "The Lord's Hour Ministries International",
    world: "Ministry World",
    summary:
      "A bilingual (English/Italian) international ministry platform with an integrated Learning Management System for its Bible College.",
    role: "Full-Stack Web Developer (Remote)",
    location: "Castelleone, Italy",
    period: { start: "2024-06", end: "2024-11" },
    liveUrl: "https://thelordshourministry.org",
    image: {
      src: "/projects/the-lords-hour-ministry.jpg",
      alt: "Homepage of The Lord's Hour Ministries website showing the 'A People Prepared for His Coming' hero section",
      width: 1904,
      height: 882,
    },
    highlights: [
      "Developed and launched a bilingual (English/Italian) international ministry platform and an integrated Learning Management System (LMS) for its Bible College (School of the Spirit).",
      "Built online application flows, multi-branch service schedules (Nigeria & Italy), testimonial submission modules and digital giving pages.",
      "Designed relational database schemas and REST API routes using PostgreSQL, Neon and Prisma ORM with protected user authentication and server-side validation.",
      "Configured technical SEO, sitemaps and Google Search Console indexing to strengthen international search discoverability.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Neon",
      "Prisma ORM",
      "REST APIs",
      "Google Search Console",
      "On-Page SEO",
      "Git",
      "GitHub",
      "Vercel",
    ],
  },
  {
    slug: "st-mary-catholic-church",
    name: "St. Mary Catholic Church",
    world: "Community World",
    summary:
      "A parish web platform with automated daily homilies, mass and confession schedules, online mass booking and ministry directories.",
    role: "Full-Stack Web Developer (Remote)",
    location: "Benin City, Nigeria",
    period: { start: "2023-11", end: "2024-04" },
    liveUrl: "https://stmaryobe.org",
    image: {
      src: "/projects/st-mary-catholic-church.jpg",
      alt: "Homepage of the St. Mary Catholic Church website showing the church name over a photo of the altar",
      width: 1904,
      height: 944,
    },
    highlights: [
      "Designed, built and deployed a parish web platform featuring automated daily homily publishing, mass and confession schedules, online mass booking and parish ministry directories.",
      "Developed responsive, mobile-first UI components in React, Next.js, TypeScript and Tailwind CSS for accessible community engagement across devices.",
      "Implemented backend API routes, PostgreSQL/Neon database storage and validated administrative workflows for content updates.",
      "Managed production deployment on Vercel and monitored search indexing and site health via Google Search Console.",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Neon",
      "Prisma ORM",
      "REST APIs",
      "Responsive Web Design",
      "Google Search Console",
      "Git",
      "GitHub",
      "Vercel",
    ],
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getProjectsUsing(technology: string): Project[] {
  return projects.filter((project) => project.technologies.includes(technology));
}
