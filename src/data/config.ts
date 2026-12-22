const config = {
  title: "Aniket Singh | Java Backend Developer",
  description: {
    long: "Final-year Information Science and Engineering student specializing in Java backend development, distributed systems and Generative AI integration. I build secure REST APIs, asynchronous processing systems and AI-powered applications using Java, Spring Boot and modern backend technologies.",
    short: "Building secure, reliable and scalable backend systems.",
  },
  keywords: [
    "Aniket",
    "portfolio",
    "java backend developer",
    "Java",
    "Spring Boot",
    "backend development",
    "distributed systems",
    "Generative AI",
    "REST APIs",
    "asynchronous processing",
    "ReachDock",
    "Open Twin",
    "PseudoPilot",
  ],
  author: "Aniket Singh",
  tagline: "Building secure, reliable and scalable backend systems.",
  location: "Bengaluru, Karnataka, India",
  email: "aniket.singh92113@gmail.com",
  site: "https://aniketsingh.dev",
  resumeUrl: "https://drive.google.com/file/d/1ZTAsmuMcuthhd_FGmy7rM6xRPj3flPH8/view?usp=drive_link",

  // for github stars button
  githubUsername: "Anniket-singh",
  githubRepo: "aniket-portfolio",

  get ogImg() {
    return this.site + "/assets/seo/og-image.png";
  },
  social: {
    twitter: "https://x.com/AniketSing96486",
    linkedin: "https://www.linkedin.com/in/aniket-singh-work/",
    github: "https://github.com/Anniket-singh",
  },
};
export { config };
