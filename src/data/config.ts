function getSiteUrl(): string | undefined {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!value) return undefined;

  try {
    const url = new URL(value);
    const hostname = url.hostname.replace(/^\[|\]$/g, "");
    if (
      !["http:", "https:"].includes(url.protocol) ||
      url.username || url.password ||
      (url.pathname !== "/" && url.pathname !== "") || url.search || url.hash ||
      hostname === "localhost" || hostname.endsWith(".localhost") ||
      hostname === "127.0.0.1" || hostname === "0.0.0.0" || hostname === "::1"
    ) return undefined;
    return url.origin;
  } catch {
    return undefined;
  }
}

const config = {
  title: "Aniket Singh | Java Backend Developer",
  description: {
    long: "Java backend developer and engineering student building distributed systems, REST APIs and AI-powered applications. Explore my projects, skills and resume.",
    short: "Java backend developer and engineering student building distributed systems, REST APIs and AI-powered applications. Explore my projects, skills and resume.",
  },
  keywords: ["Aniket Singh", "Java Backend Developer", "Java", "Spring Boot", "REST APIs", "distributed systems", "AI-powered applications", "ReachDock", "Open Twin", "PseudoPilot"],
  author: "Aniket Singh",
  tagline: "Building secure, reliable and scalable backend systems.",
  location: "Bengaluru, India",
  email: "aniketsingh92113@gmail.com",
  site: getSiteUrl(),
  resumeUrl: "https://drive.google.com/file/d/1ZTAsmuMcuthhd_FGmy7rM6xRPj3flPH8/view?usp=drive_link",

  ogImg: "/assets/seo/og-image.png",
  social: {
    twitter: "https://x.com/AniketSing96486",
    linkedin: "https://www.linkedin.com/in/aniket-singh-work/",
    github: "https://github.com/Anniket-singh",
  },
};
export { config };
