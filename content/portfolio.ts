import type { Portfolio } from "./types";

/**
 * SATU-SATUNYA sumber data portfolio.
 * Semua tema (Sasuke, Windows XP, Terminal, dst.) dan versi simpel
 * membaca dari sini. Ubah isi di file ini, jangan di dalam tema.
 */
export const portfolio: Portfolio = {
  profile: {
    name: "Lumi Novri Meckel",
    role: "Software Consultant · .NET Developer",
    secondaryRole: "UI/UX & Graphic Design",
    tagline:
      "I build modern and scalable web applications with clean and sharp focus.",
    summary:
      "Software consultant and .NET developer with 3+ years of experience building web applications. I love turning ideas into real products with efficient code, and I design the interfaces too: from Figma flows to the final pixel.",
    location: "Jakarta, Indonesia",
    email: "luminovrymekel@gmail.com",
    availability: "Open to work immediately",
  },

  socials: [
    {
      id: "github",
      label: "GitHub",
      href: "https://github.com/LumiNovryM",
      handle: "github.com/LumiNovryM",
    },
    {
      id: "linkedin",
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/lumi-novri-m-86a335223/",
      handle: "in/lumi-novri-m",
    },
    {
      id: "email",
      label: "Email",
      href: "mailto:luminovrymekel@gmail.com",
      handle: "luminovrymekel@gmail.com",
    },
  ],

  // TODO(lumi): isi pengalaman kerja yang asli. Ini masih placeholder.
  experience: [
    {
      company: "TODO: Nama perusahaan",
      role: "Software Consultant Jr / .NET Developer",
      period: "TODO: Bulan Tahun – Sekarang",
      location: "Jakarta, Indonesia",
      highlights: [
        "TODO: dampak/pencapaian utama #1",
        "TODO: dampak/pencapaian utama #2",
      ],
      stack: ["ASP.NET Core", "Blazor", "SQL Server", "Azure"],
    },
  ],

  skills: [
    {
      id: "frontend",
      label: "Frontend",
      skills: [
        { name: "React.js", description: "Build interactive and reusable user interfaces.", icon: "/assets/skills-logo/frontend/react.png" },
        { name: "Next.js", description: "Primary framework for building production web apps.", icon: "/assets/skills-logo/frontend/next.png" },
        { name: "Vue.js", description: "Create modern and reactive web applications.", icon: "/assets/skills-logo/frontend/vue.png" },
        { name: "TypeScript", description: "Write scalable and type-safe JavaScript.", icon: "/assets/skills-logo/frontend/typescript.png" },
        { name: "JavaScript", description: "Power dynamic and interactive web experiences.", icon: "/assets/skills-logo/frontend/js.png" },
        { name: "Tailwind CSS", description: "Rapidly build responsive user interfaces.", icon: "/assets/skills-logo/frontend/tailwindcss.png" },
        { name: "HTML5", description: "Structure semantic and accessible web content.", icon: "/assets/skills-logo/frontend/html.png" },
        { name: "CSS3", description: "Style responsive and modern web layouts.", icon: "/assets/skills-logo/frontend/css.png" },
        { name: "Framer Motion", description: "Creating smooth, immersive UI animations.", icon: "/assets/skills-logo/frontend/motion.png" },
        { name: "Blazor Web UI", description: "Build interactive apps using C# and .NET.", icon: "/assets/skills-logo/frontend/blazor.png" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      skills: [
        { name: "ASP.NET Core", description: "Develop enterprise-grade backend applications.", icon: "/assets/skills-logo/backend/aspnet.png" },
        { name: "Node.js", description: "Develop scalable server-side applications.", icon: "/assets/skills-logo/backend/node.png" },
        { name: "Laravel", description: "Develop robust backend systems with PHP.", icon: "/assets/skills-logo/backend/laravel.png" },
        { name: "Python", description: "Building AI, automation, and intelligent systems.", icon: "/assets/skills-logo/backend/python.png" },
        { name: "FastAPI", description: "Serving AI models through high-performance APIs.", icon: "/assets/skills-logo/backend/fastapi.png" },
        { name: "Express.js", description: "Build lightweight and fast REST APIs.", icon: "/assets/skills-logo/backend/express.png" },
        { name: "MySQL", description: "Manage structured relational databases efficiently.", icon: "/assets/skills-logo/backend/mysql.png" },
        { name: "PostgreSQL", description: "Handle advanced relational database workloads.", icon: "/assets/skills-logo/backend/postgresql.png" },
        { name: "MongoDB", description: "Store flexible NoSQL document-based data.", icon: "/assets/skills-logo/backend/mongodb.png" },
        { name: "Firebase", description: "Integrate authentication, database, and hosting.", icon: "/assets/skills-logo/backend/firebase.png" },
        { name: "REST API", description: "Connect applications through standardized endpoints.", icon: "/assets/skills-logo/backend/restapi.png" },
      ],
    },
    {
      id: "infra",
      label: "Infrastructure & DevOps",
      skills: [
        { name: "Docker", description: "Containerizing applications for reliable deployments.", icon: "/assets/skills-logo/infra/docker.png" },
        { name: "Git", description: "Track source code changes efficiently.", icon: "/assets/skills-logo/infra/git.png" },
        { name: "GitHub", description: "Collaborate and manage software projects.", icon: "/assets/skills-logo/infra/github.png" },
        { name: "GitHub Actions", description: "Automate build, testing, and deployment workflows.", icon: "/assets/skills-logo/infra/githubactions.png" },
        { name: "Linux", description: "Manage servers and development environments.", icon: "/assets/skills-logo/infra/linux.png" },
        { name: "Nginx", description: "Serve applications with high-performance routing.", icon: "/assets/skills-logo/infra/nginx.png" },
        { name: "Vercel", description: "Deploy frontend applications with ease.", icon: "/assets/skills-logo/infra/vercel.png" },
        { name: "Cloudflare", description: "Improve security, DNS, and application performance.", icon: "/assets/skills-logo/infra/cloudflare.png" },
        { name: "Azure", description: "Deploy and manage cloud-based infrastructure.", icon: "/assets/skills-logo/infra/azure.png" },
        { name: "Postman", description: "Test and document API endpoints efficiently.", icon: "/assets/skills-logo/infra/postman.png" },
      ],
    },
    {
      id: "ai",
      label: "AI",
      skills: [
        { name: "OpenAI API", description: "Integrate powerful GPT models into applications.", icon: "/assets/skills-logo/ai/openapi.png" },
        { name: "Gemini API", description: "Build AI features with Google's multimodal models.", icon: "/assets/skills-logo/ai/gemini.png" },
        { name: "LangChain", description: "Orchestrate LLM workflows and AI agents.", icon: "/assets/skills-logo/ai/langchain.png" },
        { name: "RAG", description: "Enhance AI responses with external knowledge.", icon: "/assets/skills-logo/ai/rag.png" },
        { name: "Prompt Engineering", description: "Design prompts for reliable AI outputs.", icon: "/assets/skills-logo/ai/promtengineering.png" },
        { name: "MCP", description: "Connect AI models with external tools securely.", icon: "/assets/skills-logo/ai/mcp.png" },
        { name: "AI Agents", description: "Create autonomous AI agents for tasks.", icon: "/assets/skills-logo/ai/aiagent.png" },
        { name: "Codex", description: "Efficient coding and software development.", icon: "/assets/skills-logo/ai/codex.png" },
        { name: "Claude Code", description: "Efficient coding, debugging, and codebase navigation.", icon: "/assets/skills-logo/ai/claude.png" },
      ],
    },
    {
      id: "design",
      label: "Design",
      // TODO(lumi): tambahkan ikon di /public/assets/skills-logo/design/ kalau mau.
      skills: [
        { name: "Figma", description: "Design UI flows, components, and prototypes." },
        { name: "UI/UX Design", description: "Turn user needs into clear, usable interfaces." },
        { name: "Adobe Photoshop", description: "Edit and compose visuals for web and social." },
        { name: "Adobe Illustrator", description: "Create vector assets, logos, and illustrations." },
      ],
    },
  ],

  projects: [
    {
      slug: "monster-backup",
      title: "Monster Backup Platform - Monster Data Asia Product",
      category: "Fullstack",
      description:
        "Backup automation platform with scheduling, monitoring, and cloud storage integration.",
      image: "/assets/Monster-Backup.png",
      stack: ["HTML5", "CSS3", "Nuxt.js", "Vue.js", "Pinia", "Axios", "Java SpringBoot", "JPA/Hibernate", "PostgreSQL", "Redis", "Amazon S3", "Docker", "Nginx"],
    },
    {
      slug: "lacima-telkomsel",
      title: "LACIMA Modernization Telkomsel Project at PT Klik Digital Sinergi",
      category: "Backend",
      description:
        "Geolocation data processing service for Telkomsel migration from stored procedure to API.",
      image: "/assets/Lacima.png",
      stack: ["Java SpringBoot", "JPA/Hibernate", "Oracle Database", "Stored Procedure", "Docker", "Nginx"],
    },
    {
      slug: "e-commerce-dashboard",
      title: "E-Commerce Dashboard",
      category: "Fullstack",
      description: "Admin dashboard for managing products, orders, and customers.",
      image: "/assets/E-Commerce.png",
      stack: ["Nuxt.js", "Tailwind CSS", "Spring Boot", "PostgreSQL", "Github Actions", "Docker", "Nginx", "Vercel"],
    },
  ],

  cv: {
    href: "/assets/document/CV_ATS_LumiNovriMeckel.pdf",
    fileName: "CV_ATS_LumiNovriMeckel.pdf",
  },

  allProjectsHref: "https://github.com/LumiNovryM?tab=repositories",
};

export function getSocial(id: Portfolio["socials"][number]["id"]) {
  return portfolio.socials.find((social) => social.id === id);
}
