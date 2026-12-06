import type { Experience } from "../types";

export const EXPERIENCES: Experience[] = [
  {
    company: "GSA – Gestione Servizi Aziendali",
    url: "https://gsa.eco/",
    positions: [
      {
        title: "Tech Lead",
        year: "06.2026 - present",
        description: `
- Lead architecture and technology choices for the company's application suite, used by **1,000+ users**, aligning them with business goals, and lead a small development team.
- Own **4 core applications** and their **PostgreSQL** database as DBA, shipping weekly **zero-downtime releases** through a self-hosted **Gitea** CI/CD pipeline with unit and E2E tests.
- Prepare the repositories for **agentic coding** by writing Markdown documentation with guidelines and project conventions.
            `,
        skills: [
          "Technical Leadership",
          "Software Architecture",
          "PostgreSQL",
          "Docker",
          "Docker Swarm",
          "Gitea",
          "CI/CD",
          "Jest",
          "Playwright",
          "Claude Code",
          "Agentic Coding",
          "Agile Methodologies",
        ],
      },
      {
        title: "Full-Stack Developer",
        year: "04.2025 - 05.2026",
        description: `
- Implemented an online **booking and reporting** module with **NestJS**, with requests growing every month up to **1,200/month**, reducing phone calls and waiting times.
- Cut data retrieval latency by up to **500×** with a **Redis** cache on the CMS serving web and mobile apps.
- Built full-stack features in **TypeScript** with **NestJS** and **Angular**, designing REST APIs and integrating internal services through **RabbitMQ**.
            `,
        skills: [
          "TypeScript",
          "NestJS",
          "Angular",
          "Node.js",
          "REST API",
          "RabbitMQ",
          "TypeORM",
          "PostgreSQL",
          "Redis",
          "Docker",
          "Git",
        ],
      },
      {
        title: "Software Developer Intern",
        year: "10.2024 - 03.2025",
        description: `
- Built a real-time **fleet management platform** ([WasteTrucker](/projects/wastetrucker/)) for **350+ vehicles**, integrating GPS/RFID tracking and IoT telemetry with automatic alerts.
- Detects GPS, RFID antenna and session anomalies, replacing manual vehicle-by-vehicle checks.
            `,
        skills: ["TypeScript", "Angular", "NestJS", "Socket.IO", "BullMQ", "PostgreSQL", "Redis"],
      },
    ],
  },
  {
    company: "WEEDEA srl",
    url: "https://weedea.com/",
    positions: [
      {
        title: "Web Security Intern",
        year: "06.2023 - 12.2023",
        description: `
- Hardened web server and SSH access under a **zero-trust** approach, documented in a technical guide adopted by the team.
- Ran **grey-box penetration tests**, classifying the vulnerabilities found against **OWASP**; this work became the case study of my thesis.
            `,
        skills: [
          "ZAP",
          "Burp Suite",
          "OWASP",
          "Nikto",
          "Nmap",
          "Kali Linux",
          "Penetration Testing",
          "Server Hardening",
          "SSH",
          "LaTeX",
          "Markdown",
        ],
      },
    ],
  },
];
