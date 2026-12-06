import type { ComponentType } from "react";
import {
  Angular,
  Astro,
  ClaudeAI,
  Docker,
  Git,
  JavaScript,
  Jest,
  MongoDB,
  Linux,
  MySQL,
  NestJS,
  NextJs,
  NodeJs,
  Playwright,
  PostgreSQL,
  Python,
  React,
  Redis,
  RustDark,
  RustLight,
  TailwindCSS,
  TypeScript,
} from "developer-icons";

type Icon = ComponentType<{ className?: string }>;

type TechStackItem = {
  title: string;
  href: string;
  icon: Icon;
  // variant shown in dark mode, for logos that are black on their default variant
  iconDark?: Icon;
};

export const TECH_STACK: TechStackItem[] = [
  // Programming Languages
  {
    title: "TypeScript",
    href: "https://www.typescriptlang.org/",
    icon: TypeScript,
  },
  {
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: JavaScript,
  },
  {
    title: "Python",
    href: "https://www.python.org/",
    icon: Python,
  },
  {
    title: "Rust",
    href: "https://www.rust-lang.org/",
    icon: RustDark,
    iconDark: RustLight,
  },

  // Frontend Technologies
  {
    title: "Angular",
    href: "https://angular.io/",
    icon: Angular,
  },
  {
    title: "React",
    href: "https://react.dev/",
    icon: React,
  },
  {
    title: "Next.js",
    href: "https://nextjs.org/",
    icon: NextJs,
  },
  {
    title: "Astro",
    href: "https://astro.build/",
    icon: Astro,
  },
  {
    title: "Tailwind CSS",
    href: "https://tailwindcss.com/",
    icon: TailwindCSS,
  },

  // Backend Technologies
  {
    title: "Node.js",
    href: "https://nodejs.org/",
    icon: NodeJs,
  },
  {
    title: "NestJS",
    href: "https://nestjs.com/",
    icon: NestJS,
  },

  // Databases & Caching
  {
    title: "PostgreSQL",
    href: "https://www.postgresql.org/",
    icon: PostgreSQL,
  },
  {
    title: "Redis",
    href: "https://redis.io/",
    icon: Redis,
  },
  {
    title: "MongoDB",
    href: "https://www.mongodb.com/",
    icon: MongoDB,
  },
  {
    title: "MySQL",
    href: "https://www.mysql.com/",
    icon: MySQL,
  },

  // DevOps & Development Tools
  {
    title: "Docker",
    href: "https://www.docker.com/",
    icon: Docker,
  },
  {
    title: "Git",
    href: "https://git-scm.com/",
    icon: Git,
  },
  {
    title: "Linux",
    href: "https://www.kernel.org/",
    icon: Linux,
  },

  // Testing & AI Tools
  {
    title: "Jest",
    href: "https://jestjs.io/",
    icon: Jest,
  },
  {
    title: "Playwright",
    href: "https://playwright.dev/",
    icon: Playwright,
  },
  {
    title: "Claude Code",
    href: "https://www.anthropic.com/claude-code",
    icon: ClaudeAI,
  },
];
