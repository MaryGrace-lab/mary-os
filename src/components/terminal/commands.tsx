import Link from "next/link";
import type { ReactNode } from "react";
import { certifications, education } from "@/data/credentials";
import { experience } from "@/data/experience";
import { languages, profile } from "@/data/profile";
import { getProject, projects } from "@/data/projects";
import { skillCategories } from "@/data/skills";
import { formatPeriod } from "@/lib/format";

type Command = {
  name: string;
  description: string;
  usage?: string;
  run: (args: string[]) => ReactNode;
};

const linkStyles = "text-lilac underline underline-offset-4 hover:text-white";

function Heading({ children }: { children: ReactNode }) {
  return <p className="font-semibold uppercase tracking-wider text-lilac">{children}</p>;
}

function Muted({ children }: { children: ReactNode }) {
  return <span className="text-soft-purple/70">{children}</span>;
}

function ProjectDetails({ slug }: { slug: string }) {
  const project = getProject(slug);
  if (!project) return null;
  return (
    <div className="flex flex-col gap-2">
      <Heading>{project.name}</Heading>
      <p>
        {project.role} <Muted>· {formatPeriod(project.period)}</Muted>
      </p>
      <p>{project.summary}</p>
      <p>
        <Muted>stack:</Muted> {project.technologies.join(", ")}
      </p>
      <p>
        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={linkStyles}>
          {project.liveUrl.replace("https://", "")}
        </a>{" "}
        <Muted>·</Muted>{" "}
        <Link href={`/projects/${project.slug}`} className={linkStyles}>
          full case study
        </Link>
      </p>
    </div>
  );
}

function findProjectSlug(query: string): string | undefined {
  const term = query.toLowerCase();
  return projects.find(
    (project) => project.slug.startsWith(term) || project.name.toLowerCase().includes(term),
  )?.slug;
}

export const commands: Command[] = [
  {
    name: "help",
    description: "List available commands",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Available commands</Heading>
        <ul>
          {commands.map((command) => (
            <li key={command.name} className="grid grid-cols-[9rem_1fr] gap-2 sm:grid-cols-[12rem_1fr]">
              <span className="text-lilac">{command.usage ?? command.name}</span>
              <Muted>{command.description}</Muted>
            </li>
          ))}
          <li className="grid grid-cols-[9rem_1fr] gap-2 sm:grid-cols-[12rem_1fr]">
            <span className="text-lilac">history</span>
            <Muted>Show commands you have run</Muted>
          </li>
          <li className="grid grid-cols-[9rem_1fr] gap-2 sm:grid-cols-[12rem_1fr]">
            <span className="text-lilac">clear</span>
            <Muted>Clear the screen (or Ctrl+L)</Muted>
          </li>
        </ul>
        <Muted>Tip: ↑/↓ browse history · Tab completes commands.</Muted>
      </div>
    ),
  },
  {
    name: "about",
    description: "Who is Mary?",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>{profile.name}</Heading>
        <p>
          {profile.headline} <Muted>· {profile.location}</Muted>
        </p>
        <p>{profile.summary}</p>
      </div>
    ),
  },
  {
    name: "whoami",
    description: "Identify the current user",
    run: () => (
      <p>
        visitor <Muted>· exploring the digital interface of {profile.name}. Status: {profile.status}.</Muted>
      </p>
    ),
  },
  {
    name: "projects",
    description: "List projects",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Projects</Heading>
        <ul className="flex flex-col gap-1">
          {projects.map((project) => (
            <li key={project.slug}>
              <span className="text-lilac">{project.slug}</span> <Muted>·</Muted> {project.name}{" "}
              <Muted>({formatPeriod(project.period)})</Muted>
            </li>
          ))}
        </ul>
        <Muted>Type &quot;project &lt;name&gt;&quot; for details, e.g. project benedictine</Muted>
      </div>
    ),
  },
  {
    name: "project",
    usage: "project <name>",
    description: "Show one project in detail",
    run: ([query]) => {
      if (!query) return <p>Usage: project &lt;name&gt;. Try &quot;projects&quot; to see the list.</p>;
      const slug = findProjectSlug(query);
      if (!slug) return <p className="text-danger">No project matches &quot;{query}&quot;. Type &quot;projects&quot; to see the list.</p>;
      return <ProjectDetails slug={slug} />;
    },
  },
  {
    name: "skills",
    description: "List technical skills",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Technical skills</Heading>
        <ul className="flex flex-col gap-1">
          {skillCategories.map((category) => (
            <li key={category.id}>
              <span className="text-lilac">{category.label}:</span>{" "}
              {category.skills.map((skill) => skill.name).join(", ")}
            </li>
          ))}
        </ul>
        <Muted>Interests: {profile.interests.join(", ")}</Muted>
      </div>
    ),
  },
  {
    name: "experience",
    description: "Work and volunteer experience",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Experience</Heading>
        <ul className="flex flex-col gap-1">
          {experience.map((item) => (
            <li key={item.id}>
              <span className="text-lilac">{item.role}</span> <Muted>·</Muted> {item.organisation}{" "}
              <Muted>({formatPeriod(item.period)})</Muted>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    name: "education",
    description: "Education history",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Education</Heading>
        {education.map((item) => (
          <p key={item.id}>
            <span className="text-lilac">{item.title}</span> <Muted>·</Muted> {item.institution}{" "}
            <Muted>({item.dates})</Muted>
          </p>
        ))}
      </div>
    ),
  },
  {
    name: "certifications",
    description: "Certifications and training",
    run: () => (
      <div className="flex flex-col gap-2">
        <Heading>Certifications &amp; training</Heading>
        <ul className="flex flex-col gap-1">
          {certifications.map((item) => (
            <li key={item.id}>
              <span className="text-lilac">{item.title}</span> <Muted>·</Muted> {item.institution}{" "}
              <Muted>({item.dates})</Muted>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    name: "languages",
    description: "Spoken languages",
    run: () => (
      <ul className="flex flex-col gap-1">
        {languages.map((language) => (
          <li key={language.name}>
            <span className="text-lilac">{language.name}</span> <Muted>· {language.level}</Muted>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "resume",
    description: "Open the full resume",
    run: () => (
      <p>
        Full resume:{" "}
        <Link href="/resume" className={linkStyles}>
          /resume
        </Link>{" "}
        <Muted>(includes a Save as PDF option)</Muted>
      </p>
    ),
  },
  {
    name: "contact",
    description: "How to reach Mary",
    run: () => (
      <ul className="flex flex-col gap-1">
        <li>
          <Muted>email</Muted>{" "}
          <a href={`mailto:${profile.email}`} className={linkStyles}>
            {profile.email}
          </a>
        </li>
        {profile.links.map((link) => (
          <li key={link.href}>
            <Muted>{link.label.toLowerCase()}</Muted>{" "}
            <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkStyles}>
              {link.href.replace("https://", "")}
            </a>
          </li>
        ))}
      </ul>
    ),
  },
  {
    name: "sudo",
    description: "Run as administrator",
    run: () => (
      <p>
        Permission denied. MARY.OS runs on least privilege. <Muted>Try &quot;contact&quot; instead.</Muted>
      </p>
    ),
  },
];

export const builtInCommands = ["clear", "history"];

export const commandNames = [...commands.map((command) => command.name), ...builtInCommands].sort();

export function completeInput(input: string): string[] {
  const [name, ...rest] = input.trimStart().split(/\s+/);
  if (rest.length === 0) {
    return commandNames.filter((command) => command.startsWith(name.toLowerCase()));
  }
  if (name === "project" && rest.length === 1) {
    return projects
      .map((project) => project.slug)
      .filter((slug) => slug.startsWith(rest[0].toLowerCase()))
      .map((slug) => `project ${slug}`);
  }
  return [];
}

export function runCommand(input: string): ReactNode {
  const [name, ...args] = input.trim().split(/\s+/);
  const command = commands.find((item) => item.name === name.toLowerCase());
  if (command) return command.run(args);

  const suggestion = commandNames.find((item) => item.startsWith(name.toLowerCase().slice(0, 2)));
  return (
    <p className="text-danger">
      command not found: {name}.{" "}
      {suggestion ? `Did you mean "${suggestion}"? ` : ""}
      Type &quot;help&quot; for a list of commands.
    </p>
  );
}
