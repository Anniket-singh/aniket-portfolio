import { config } from "@/data/config";
import { EDUCATION_ACHIEVEMENTS } from "@/data/constants";
import projects from "@/data/projects";

export function GET() {
  const projectLines = projects.map((p) => {
    const source = p.github ? ` (source: ${p.github})` : "";
    const projectLink = p.live && p.live !== "#" ? `[${p.title}](${p.live})` : p.title;
    return `- ${projectLink}: ${p.category}${source}`;
  });

  const education = EDUCATION_ACHIEVEMENTS.flatMap((entry) => [
    `### ${entry.title}${entry.organization ? ` — ${entry.organization}` : ""}`,
    ...(entry.period ? [entry.period] : []),
    entry.description,
    ...(entry.details?.map((detail) => `- ${detail}`) ?? []),
    "",
  ]);

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    ...(config.site ? [`Site: ${config.site}`] : []),
    "Professional focus: Java backend development, Spring Boot, REST APIs, distributed systems and AI-powered applications.",
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Education & Achievements",
    "",
    ...education,
    "## Resume",
    "",
    `- [Resume](${config.site ? `${config.site}/resume` : "/resume"})`,
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- Contact form: ${config.site ? `${config.site}/#contact` : "/#contact"}`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- X: ${config.social.twitter}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
