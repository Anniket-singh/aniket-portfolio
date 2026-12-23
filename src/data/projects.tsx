import AceTernityLogo from "@/components/logos/aceternity";
import SlideShow from "@/components/slide-show";
import { Button } from "@/components/ui/button";
import { TypographyH3, TypographyP } from "@/components/ui/typography";
import { ArrowUpRight, Braces, ExternalLink, FolderTree, Link2, MoveUpRight, Terminal } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ReactNode } from "react";
const BASE_PATH = "/assets/projects-screenshots";

// Renders a brand SVG from /public as a monochrome glyph that inherits the
// surrounding text color (the skill dock styles every icon via currentColor),
// so full-color marks like Mistral flatten to match the rest of the set.
const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

const ProjectsLinks = ({ live, repo }: { live?: string; repo?: string }) => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-start gap-3 my-3 mb-8">
      {live && live !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={live}
        >
          <Button variant={"default"} size={"sm"}>
            Visit Website
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
      {repo && repo !== "#" && (
        <Link
          className="font-mono underline flex gap-2"
          rel="noopener"
          target="_new"
          href={repo}
        >
          <Button variant={"default"} size={"sm"}>
            Github
            <ArrowUpRight className="ml-3 w-5 h-5" />
          </Button>
        </Link>
      )}
    </div>
  );
};

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};
// Brand chips sourced from thesvg CLI mono SVGs in /public/assets/logos,
// rendered via MaskIcon so each one inherits the dock's currentColor.
const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});
const localBrand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/keyboard/logos/${file}`} title={title} />,
});
const textBrand = (title: string, mark: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold leading-none">{mark}</span>,
});
const iconBrand = (title: string, icon: ReactNode): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon,
});
const PROJECT_SKILLS = {
  java: localBrand("Java 21", "java.svg"),
  springBoot: localBrand("Spring Boot", "springboot.svg"),
  springSecurity: localBrand("Spring Security", "springboot.svg"),
  oauth: textBrand("OAuth 2.0", "OAuth"),
  jwt: textBrand("JWT", "JWT"),
  qdrant: localBrand("Qdrant", "qdrant.svg"),
  gemini: textBrand("Gemini API", "Gemini"),
  maven: iconBrand("Maven", <Braces className="h-4 w-4" />),
  jline: iconBrand("JLine", <Terminal className="h-4 w-4" />),
  jackson: iconBrand("Jackson", <Braces className="h-4 w-4" />),
  javaNio: iconBrand("Java NIO", <FolderTree className="h-4 w-4" />),
  flyway: localBrand("Flyway", "flyway.svg"),
  azure: localBrand("Microsoft Azure", "azure.svg"),
  nginx: localBrand("Nginx", "nginx.svg"),
  caddy: textBrand("Caddy", "Caddy"),
  // Existing project technologies follow.
  next: brand("Next.js", "nextdotjs-mono.svg"),
  chakra: brand("Chakra UI", "chakra-ui-mono.svg"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  prisma: brand("Prisma", "prisma-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  mongo: brand("MongoDB", "mongodb-mono.svg"),
  express: brand("Express", "express-mono.svg"),
  reactQuery: brand("React Query", "react-query-mono.svg"),
  shadcn: brand("shadcn/ui", "shadcn-ui-mono.svg"),
  // Not in the thesvg registry — keep the existing custom logo.
  aceternity: {
    title: "Aceternity",
    bg: "black",
    fg: "white",
    icon: <AceTernityLogo />,
  },
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  docker: brand("Docker", "docker-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  yjs: {
    title: "Y.js",
    bg: "black",
    fg: "white",
    icon: (
      <span>
        <strong>Y</strong>js
      </span>
    ),
  },
  firebase: brand("Firebase", "firebase-mono.svg"),
  sockerio: brand("Socket.io", "socketdotio-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  ts: brand("TypeScript", "typescript-mono.svg"),
  vue: brand("Vue.js", "vuedotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  sanity: brand("Sanity", "sanity-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  trpc: brand("tRPC", "trpc-mono.svg"),
  drizzle: brand("Drizzle ORM", "drizzle-mono.svg"),
  hono: brand("Hono", "hono-mono.svg"),
  redis: brand("Redis / BullMQ", "redis-mono.svg"),
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  // React Native reuses the React mark.
  reactNative: brand("React Native", "react-mono.svg"),
  betterAuth: brand("Better Auth", "better-auth-mono.svg"),
  // Not in the thesvg registry — keep the text marks.
  zustand: {
    title: "Zustand",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Zu</span>,
  },
  partykit: {
    title: "PartyKit",
    bg: "black",
    fg: "white",
    icon: <span className="text-base">🎈</span>,
  },
  hocuspocus: {
    title: "Hocuspocus",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Hp</span>,
  },
  // React Flow ships under the xyflow brand.
  reactFlow: brand("React Flow", "xyflow-mono.svg"),
  codemirror: brand("CodeMirror", "codemirror-mono.svg"),
  // "Satori / sharp" — uses the sharp mark.
  satori: brand("Satori / sharp", "sharp-mono.svg"),
  turborepo: brand("Turborepo", "turborepo-mono.svg"),
  // Vercel AI SDK uses the Vercel mark.
  aiSDK: brand("Vercel AI SDK", "vercel-mono.svg"),
  anthropic: brand("Anthropic Claude", "anthropic-mono.svg"),
  mistral: brand("Mistral AI", "mistral-ai-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  astro: brand("Astro", "astro-mono.svg"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  ollama: brand("Ollama", "ollama-mono.svg"),
  // Not in the thesvg registry — keep the text mark.
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  // Not in the thesvg registry — keep the text marks.
  expo: {
    title: "Expo",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Expo</span>,
  },
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
};
export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  backendLabel?: string;
  content: React.ReactNode | any;
  github?: string;
  live: string;
};
const projects: Project[] = [
  {
    id: "reachdock",
    category: "Email Scheduling & Campaign Platform",
    title: "ReachDock",
    src: "/assets/projects-screenshots/reachdock/dashboard-overview.png",
    screenshots: ["dashboard-overview.png"],
    skills: {
      frontend: [localBrand("React", "react.svg")],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.springBoot,
        PROJECT_SKILLS.springSecurity,
        PROJECT_SKILLS.oauth,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.redis,
        PROJECT_SKILLS.flyway,
        PROJECT_SKILLS.docker,
        PROJECT_SKILLS.azure,
        PROJECT_SKILLS.nginx,
        PROJECT_SKILLS.caddy,
      ],
    },
    live: "https://reachdock.indiasouthcentral.cloudapp.azure.com/",
    github: "https://github.com/Anniket-singh/ReachDock",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A backend-first email scheduling and campaign platform built around
            asynchronous processing, reliability, and secure delivery.
          </TypographyP>
          <TypographyP className="font-mono ">
            ReachDock combines a React frontend with Java 21 and Spring Boot REST
            APIs to support email composition, bulk campaigns, drafts, scheduled
            delivery, and sender management. It separates email delivery work
            from synchronous API requests while providing a web interface for
            managing email workflows.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Application dashboard</TypographyH3>
          <p className="font-mono mb-2">
            ReachDock workspace overview.
          </p>
          <Image
            src={`${BASE_PATH}/reachdock/dashboard-overview.png`}
            alt="ReachDock workspace overview dashboard"
            width={1917}
            height={903}
            className="my-2 h-auto w-full rounded-xl ring-1 ring-border"
            sizes="(max-width: 768px) 100vw, 896px"
          />

          <TypographyH3 className="my-4 mt-8">Asynchronous delivery pipeline</TypographyH3>
          <p className="font-mono mb-2">
            Scheduled email processing uses Redis Sorted Sets, with Redis Streams
            supporting asynchronous delivery workflows. Background processing
            keeps delivery work separate from the synchronous REST API request
            path.
          </p>

          <TypographyH3 className="my-4 mt-8">Reliability &amp; fault tolerance</TypographyH3>
          <p className="font-mono mb-2">
            The Transactional Outbox pattern, exponential-backoff retries, and
            job recovery mechanisms support resilient background processing. A
            configured sender limit of 500 emails per hour helps constrain
            sending volume; this is a configuration value, not a throughput
            benchmark.
          </p>

          <TypographyH3 className="my-4 mt-8">Authentication &amp; security</TypographyH3>
          <p className="font-mono mb-2">
            Spring Security and Google OAuth 2.0 provide authentication. SMTP
            credentials are encrypted with AES/GCM, and sender configuration is
            managed through the application without exposing credential values.
          </p>

          <TypographyH3 className="my-4 mt-8">Database &amp; persistence</TypographyH3>
          <p className="font-mono mb-2">
            PostgreSQL provides relational persistence, with schema changes
            managed through seven version-controlled Flyway migrations.
          </p>

          <TypographyH3 className="my-4 mt-8">Cloud deployment &amp; infrastructure</TypographyH3>
          <p className="font-mono mb-2">
            Deployed on Microsoft Azure with Docker Compose, the application
            uses Spring Boot, PostgreSQL, Redis, Nginx, and Caddy services and is
            accessible over HTTPS.
          </p>
          <p className="font-mono mb-2 mt-8 text-center">
            ReachDock is live, with ongoing improvements to the frontend
            experience and interface.
          </p>
        </div>
      );
    },
  },
  {
    id: "open-twin",
    category: "AI-Powered Professional Knowledge Clone",
    title: "Open Twin",
    src: "/assets/projects-screenshots/open-twin/scroll-preview.png",
    screenshots: ["landing.png", "how-it-works.png", "features.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.springBoot,
        PROJECT_SKILLS.springSecurity,
        PROJECT_SKILLS.jwt,
        PROJECT_SKILLS.postgres,
        PROJECT_SKILLS.qdrant,
        PROJECT_SKILLS.gemini,
      ],
    },
    live: "https://open-twin-frontend.vercel.app/",
    github: "https://github.com/Anniket-singh/openTWIN",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A document-powered AI knowledge platform that transforms professional
            information into a private, conversational digital twin using
            Retrieval-Augmented Generation.
          </TypographyP>
          <TypographyP className="font-mono ">
            Open Twin enables users to upload professional documents and interact
            with their knowledge through conversational AI. Its Java 21 and
            Spring Boot backend manages document processing, authentication,
            data persistence, and AI-powered retrieval.
          </TypographyP>
          <ProjectsLinks live={this.live} repo={this.github} />

          <TypographyH3 className="my-4 mt-8">Application overview</TypographyH3>
          <p className="font-mono mb-2">
            A look at Open Twin&apos;s public landing page and the product workflow.
          </p>
          <SlideShow
            images={[
              `${BASE_PATH}/open-twin/landing.png`,
              `${BASE_PATH}/open-twin/how-it-works.png`,
              `${BASE_PATH}/open-twin/features.png`,
            ]}
          />

          <TypographyH3 className="my-4 mt-8">
            Document ingestion &amp; knowledge processing
          </TypographyH3>
          <p className="font-mono mb-2">
            The platform accepts PDF, DOCX, and TXT documents, extracts their
            text, and divides it into chunks for retrieval. Generated embeddings
            help build a searchable personal knowledge base from the uploaded
            material.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Retrieval-Augmented Generation
          </TypographyH3>
          <p className="font-mono mb-2">
            Gemini embeddings represent document chunks for semantic search in
            Qdrant. Relevant context is retrieved and supplied to the language
            model to ground conversational responses in the user&apos;s documents.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Authentication &amp; data isolation
          </TypographyH3>
          <p className="font-mono mb-2">
            Spring Security and JWT-based authentication protect application
            access. Document-level permissions and per-user vector retrieval
            filters help restrict document access to the appropriate user.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Persistence &amp; source attribution
          </TypographyH3>
          <p className="font-mono mb-2">
            PostgreSQL stores relational application data using Spring Data JPA
            and Hibernate, while Qdrant stores vector representations for
            retrieval. Responses include source references to the documents used
            to provide context.
          </p>

          <TypographyH3 className="my-4 mt-8">Cloud deployment</TypographyH3>
          <p className="font-mono mb-2">
            The frontend is deployed on Vercel, the Spring Boot backend on Render,
            and vector storage uses Qdrant Cloud.
          </p>
        </div>
      );
    },
  },  {
    id: "pseudopilot",
    category: "AI Software Engineering Agent",
    title: "PseudoPilot",
    src: "/assets/projects-screenshots/pseudopilot/terminal-startup.png",
    screenshots: ["terminal-startup.png"],
    skills: {
      frontend: [],
      backend: [
        PROJECT_SKILLS.java,
        PROJECT_SKILLS.maven,
        PROJECT_SKILLS.gemini,
        PROJECT_SKILLS.jline,
        PROJECT_SKILLS.jackson,
        PROJECT_SKILLS.javaNio,
      ],
    },
    backendLabel: "Core Engineering & AI",
    live: "#",
    github: "https://github.com/Anniket-singh/pseudopilot",
    get content() {
      return (
        <div>
          <TypographyP className="font-mono text-2xl text-center">
            A project-aware terminal AI agent that understands code through
            relevant repository context, built using Java 21 and the Gemini API.
          </TypographyP>
          <TypographyP className="font-mono ">
            PseudoPilot is a terminal-based software engineering assistant that
            analyzes the structure and contents of a local software project to
            provide context-aware code explanations. It selects relevant project
            files and constructs prompts informed by repository context.
          </TypographyP>
          <ProjectsLinks repo={this.github} />
          <Image
            src={`${BASE_PATH}/pseudopilot/terminal-startup.png`}
            alt="PseudoPilot terminal startup with project, Gemini, and context engine status"
            width={1807}
            height={825}
            className="my-2 h-auto w-full rounded-xl ring-1 ring-border"
            sizes="(max-width: 768px) 100vw, 896px"
          />

          <TypographyH3 className="my-4 mt-8">
            Project-aware context engine
          </TypographyH3>
          <p className="font-mono mb-2">
            Java NIO-based directory traversal discovers project files while
            ignored-path filtering excludes irrelevant content. PseudoPilot can
            extract Java metadata and select relevant source files so prompts
            reflect the project being explored.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Modular software architecture
          </TypographyH3>
          <p className="font-mono mb-2">
            Interface-based component separation and dependency injection keep
            scanning, retrieval, prompt construction, and Gemini integration in
            independent modules. This separation gives the Java application
            clear responsibilities and room to extend.
          </p>

          <TypographyH3 className="my-4 mt-8">
            Context-aware AI integration
          </TypographyH3>
          <p className="font-mono mb-2">
            Selected project files provide repository-aware context for prompts
            sent to the Gemini API. PseudoPilot returns contextual code
            explanations through its terminal interface.
          </p>

          <TypographyH3 className="my-4 mt-8">Terminal user experience</TypographyH3>
          <p className="font-mono mb-2">
            A JLine-based interactive command-line interface presents themed
            output and startup status indicators, giving developers a focused
            terminal workflow.
          </p>

          <TypographyH3 className="my-4 mt-8">Core Java engineering</TypographyH3>
          <p className="font-mono mb-2">
            Built with Java 21 and Maven, PseudoPilot uses object-oriented,
            interface-based modules. Jackson supports JSON processing, while
            Java NIO provides filesystem operations for inspecting local project
            structure.
          </p>
        </div>
      );
    },
  },
];
export default projects;
