import {
  siApachejmeter,
  siApachekafka,
  siC,
  siCss,
  siCypress,
  siDbeaver,
  siDocker,
  siGit,
  siGithub,
  siGitlab,
  siGrafana,
  siHtml5,
  siJavascript,
  siJira,
  siK6,
  siKubernetes,
  siLinux,
  siLocust,
  siMongodb,
  siMysql,
  siOpenjdk,
  siPostgresql,
  siPostman,
  siRedis,
  siTypescript,
  type SimpleIcon,
} from "simple-icons";

/** Brand logos (Simple Icons, CC0) by tech-stack item name. Missing names get a code icon. */
const icons: Record<string, SimpleIcon> = {
  "Apache Kafka": siApachekafka,
  C: siC,
  CSS: siCss,
  Cypress: siCypress,
  DBeaver: siDbeaver,
  Docker: siDocker,
  Git: siGit,
  GitHub: siGithub,
  GitLab: siGitlab,
  Grafana: siGrafana,
  HTML: siHtml5,
  Java: siOpenjdk,
  JavaScript: siJavascript,
  Jira: siJira,
  JMeter: siApachejmeter,
  k6: siK6,
  Kubernetes: siKubernetes,
  Linux: siLinux,
  Locust: siLocust,
  MongoDB: siMongodb,
  MySQL: siMysql,
  PostgreSQL: siPostgresql,
  Postman: siPostman,
  Redis: siRedis,
  TypeScript: siTypescript,
};

/** Relative luminance of a "RRGGBB" colour, 0 (black) to 1 (white). */
function luminance(hex: string) {
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.04045) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
}

export function getTechIcon(name: string) {
  const icon = icons[name];
  if (!icon) return undefined;
  // Near-black brand colours (GitHub, Kafka…) would vanish on the dark theme; use the text colour.
  return { path: icon.path, color: luminance(icon.hex) < 0.05 ? undefined : `#${icon.hex}` };
}
