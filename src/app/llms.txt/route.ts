import { config } from "@/data/config";
import { EDUCATION_ACHIEVEMENTS } from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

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

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Education & Achievements",
    "",
    ...education,
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    `- [Resume](${config.site}/resume)`,
    "",
    "## Contact",
    "",
    `- Email: ${config.email.replace("@", "(at)")}`,
    `- Contact form: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- X: ${config.social.twitter}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
