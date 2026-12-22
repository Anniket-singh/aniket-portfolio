type UmamiConfig = { scriptUrl: string; siteId: string };

/** Umami is opt-in and needs both the owner's script URL and site ID. */
export function getUmamiConfig(
  scriptUrl = process.env.UMAMI_DOMAIN?.trim(),
  siteId = process.env.UMAMI_SITE_ID?.trim(),
): UmamiConfig | null {
  if (!scriptUrl || !siteId) return null;

  try {
    const url = new URL(scriptUrl);
    if (
      (url.protocol !== "https:" && url.protocol !== "http:") ||
      !url.hostname ||
      url.username ||
      url.password
    ) return null;
    return { scriptUrl: url.toString(), siteId };
  } catch {
    return null;
  }
}
