import type { SkillGroup, Strength } from "@/lib/schema";

/** Core strengths, self-rated 0–100. Shown as bars in two columns. */
export const strengths: Strength[] = [
  { name: "QA Engineering (Manual & Exploratory)", level: 95 },
  { name: "Full-stack Web Development", level: 85 },
  { name: "DevOps & Infrastructure (Docker, Kubernetes, Linux)", level: 80 },
  { name: "Networking & Security Testing", level: 78 },
];

/**
 * Tech stack. Each group is one scrolling row of chips. Logos come from
 * src/lib/tech-icons.ts; anything without one gets a generic code icon.
 */
export const skills: SkillGroup[] = [
  {
    group: "Testing & tools",
    items: [
      "Playwright",
      "Cypress",
      "Postman",
      "k6",
      "JMeter",
      "Locust",
      "Git",
      "GitHub",
      "GitLab",
      "Jira",
      "Grafana",
      "Wazuh",
      "DBeaver",
      "Webhooks",
      "OAuth",
    ],
  },
  {
    group: "Languages, databases & infrastructure",
    items: [
      "JavaScript",
      "TypeScript",
      "Java",
      "C",
      "HTML",
      "CSS",
      "PostgreSQL",
      "MySQL",
      "MSSQL",
      "Oracle Database",
      "MongoDB",
      "DynamoDB",
      "Aurora",
      "Redis",
      "Apache Kafka",
      "Docker",
      "Kubernetes",
      "AWS Lambda",
      "Linux",
    ],
  },
  {
    group: "Practices & soft skills",
    items: [
      "Test Automation",
      "Functional Testing",
      "API Testing",
      "Regression Testing",
      "E2E Testing",
      "Load Testing",
      "Page Object Model",
      "RBAC",
      "Test Planning",
      "Test Case Design",
      "Bug Tracking",
      "STLC",
      "Agile",
      "Log Analysis",
      "Problem Solving",
      "Team Leadership",
      "Mentoring",
      "Teaching",
      "Team Coordination",
      "Technical Guidance",
      "Communication",
    ],
  },
];
