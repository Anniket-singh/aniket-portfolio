
import { cacheLife } from "next/cache";
import { config } from "@/data/config";

// A five-minute cache keeps anonymous API usage below GitHub's unauthenticated limit.
export async function getGithubStars(): Promise<number | null> {
  "use cache";
  cacheLife({ stale: 300, revalidate: 300 });

  let res: Response;
  try {
    res = await fetch(
      `https://api.github.com/repos/${config.githubUsername}/${config.githubRepo}`,
      { headers: { Accept: "application/vnd.github+json" } },
    );
  } catch {
    return null;
  }
  if (!res.ok) return null;

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    return null;
  }
  if (
    typeof data !== "object" ||
    data === null ||
    !("stargazers_count" in data) ||
    typeof data.stargazers_count !== "number" ||
    !Number.isSafeInteger(data.stargazers_count) ||
    data.stargazers_count < 0
  ) return null;

  return data.stargazers_count;
}
