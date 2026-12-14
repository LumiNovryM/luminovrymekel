import type { Portfolio } from "./types";

/**
 * SATU-SATUNYA sumber data portfolio.
 * Semua tema (Sasuke, Windows XP, Terminal, dst.) dan versi simpel
 * membaca dari sini. Ubah isi di file ini, jangan di dalam tema.
 *
 * Sumber: CV_ATS_Lumi_Novri_Meckel_Latest.pdf
 */
export const portfolio: Portfolio = {
  profile: {
    name: "Lumi Novri Meckel",
    role: "Software Consultant · .NET Developer",
    secondaryRole: "UI/UX & Graphic Design",
    tagline:
      "I design and build web apps for businesses, from the database to the last pixel.",
    summary:
      "Software consultant and .NET developer with 4+ years of building web applications, including 3+ years of freelance work for international clients on Upwork. I take a project from requirements and Figma screens through the backend, the database and deployment.",
    location: "Depok, Indonesia",
    email: "luminovrymekel@gmail.com",
    availability: "Taking on freelance projects",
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

  services: [
    {
      id: "web",
      title: "Web apps & dashboards",
      description:
        "Company websites, admin panels and internal tools, built end to end and handed over with documentation.",
      tools: ["Next.js", "React", "Vue / Nuxt", "Laravel", "ASP.NET"],
    },
    {
      id: "backend",
      title: "Backend & API integration",
      description:
        "REST APIs, authentication, payment or third-party integrations, and the business logic behind them.",
      tools: [".NET", "Laravel", "Spring Boot", "Node.js"],
    },
    {
      id: "design",
      title: "UI/UX & visual design",
      description:
        "User flows, screens and design systems in Figma, plus graphics for web and social media.",
      tools: ["Figma", "Photoshop", "Illustrator"],
    },
    {
      id: "database",
      title: "Database tuning & migration",
      description:
        "Slow queries, schema design, migrations, backups and high availability for SQL Server, PostgreSQL and MySQL.",
      tools: ["SQL Server", "PostgreSQL", "MySQL", "ProxySQL"],
    },
  ],

  experience: [
    {
      company: "PT Perangkat Lunak Indonesia",
      role: "Software Consultant",
      period: "Aug 2026 – Present",
      highlights: [
        "Build and maintain enterprise web apps in C#, ASP.NET MVC and Kendo UI covering master data, campaign management and logistics.",
        "Design data access layers with Dapper and SQL Server: stored procedures, transactions, and bulk upload through staging tables.",
        "Ship Excel template download, upload and export features on S3 with validation and error logging, covered by NUnit tests.",
        "Work directly with client stakeholders to turn business requirements into technical solutions.",
      ],
      stack: ["C#", "ASP.NET MVC", "Kendo UI", "Dapper", "SQL Server", "NUnit", "AWS S3", "Talend"],
    },
    {
      company: "PT Nexa Digital Solutions",
      role: "Fullstack Developer",
      period: "Oct 2025 – May 2026",
      location: "Remote",
      highlights: [
        "Developed fullstack web applications with C#, .NET Core, React, Next.js and Laravel.",
        "Designed REST APIs and backend services for frontend apps and third-party integrations.",
        "Improved performance through query tuning, backend optimisation and better frontend rendering.",
      ],
      stack: [".NET Core", "C#", "React", "Next.js", "Laravel", "PHP"],
    },
    {
      company: "PT Klik Digital Sinergi",
      role: "Front End / Fullstack Developer",
      period: "Jun 2024 – Oct 2025",
      location: "South Jakarta (Hybrid)",
      highlights: [
        "Led business-critical SSR apps with Nuxt 3, Vue 3 and Spring Boot in an Agile team.",
        "Built modular frontend architecture with reusable Vue components and composables.",
        "Designed .NET Core REST APIs with JWT auth and tuned SQL Server schemas and queries.",
      ],
      stack: ["Nuxt 3", "Vue 3", "TypeScript", "Spring Boot", ".NET Core", "SQL Server", "Tailwind CSS"],
    },
    {
      company: "Monster Data Asia",
      role: "Jr. Database Consultant",
      period: "Feb 2024 – Jun 2024",
      location: "South Jakarta",
      highlights: [
        "Administered SQL Server: backup, restore, security and routine maintenance.",
        "Optimised queries and structures for faster reporting and transactions.",
        "Ran migrations and deployments across multiple client environments.",
      ],
      stack: ["SQL Server", "PostgreSQL", "MySQL"],
    },
    {
      company: "Monster Data Asia",
      role: "Jr. Support Engineer (Intern)",
      period: "Aug 2023 – Feb 2024",
      location: "South Jakarta",
      highlights: [
        "Implemented high-availability database setups with HAProxy and ProxySQL for load balancing and failover.",
        "Investigated production incidents and monitored infrastructure before it broke.",
      ],
      stack: ["HAProxy", "ProxySQL", "Linux"],
    },
    {
      company: "Upwork",
      role: "Fullstack Developer (Freelance)",
      period: "Aug 2022 – Jan 2026",
      location: "Remote",
      highlights: [
        "Delivered fullstack web apps for international clients, end to end from requirements to deployment.",
        "Designed schemas, business logic and REST APIs with Laravel, React, Next.js, PHP and C#.",
      ],
      stack: ["Laravel", "React", "Next.js", "PHP", "C#"],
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
        { name: "Nuxt.js", description: "SSR Vue apps for business-critical products." },
        { name: "TypeScript", description: "Write scalable and type-safe JavaScript.", icon: "/assets/skills-logo/frontend/typescript.png" },
        { name: "JavaScript", description: "Power dynamic and interactive web experiences.", icon: "/assets/skills-logo/frontend/js.png" },
        { name: "Tailwind CSS", description: "Rapidly build responsive user interfaces.", icon: "/assets/skills-logo/frontend/tailwindcss.png" },
        { name: "Kendo UI", description: "Data-heavy enterprise grids and forms.", },
        { name: "Blazor Web UI", description: "Build interactive apps using C# and .NET.", icon: "/assets/skills-logo/frontend/blazor.png" },
        { name: "Framer Motion", description: "Creating smooth, immersive UI animations.", icon: "/assets/skills-logo/frontend/motion.png" },
        { name: "HTML5", description: "Structure semantic and accessible web content.", icon: "/assets/skills-logo/frontend/html.png" },
        { name: "CSS3", description: "Style responsive and modern web layouts.", icon: "/assets/skills-logo/frontend/css.png" },
      ],
    },
    {
      id: "backend",
      label: "Backend",
      skills: [
        { name: "C#", description: "Main language for enterprise backends." },
        { name: "ASP.NET Core", description: "Develop enterprise-grade backend applications.", icon: "/assets/skills-logo/backend/aspnet.png" },
        { name: "ASP.NET MVC", description: "Server-rendered enterprise web applications." },
        { name: "Dapper", description: "Fast, explicit data access over SQL." },
        { name: "NUnit", description: "Unit tests for controllers, services and flows." },
        { name: "Spring Boot", description: "Java services with JPA/Hibernate." },
        { name: "Laravel", description: "Develop robust backend systems with PHP.", icon: "/assets/skills-logo/backend/laravel.png" },
        { name: "Node.js", description: "Develop scalable server-side applications.", icon: "/assets/skills-logo/backend/node.png" },
        { name: "Express.js", description: "Build lightweight and fast REST APIs.", icon: "/assets/skills-logo/backend/express.png" },
        { name: "Python", description: "Building AI, automation, and intelligent systems.", icon: "/assets/skills-logo/backend/python.png" },
        { name: "FastAPI", description: "Serving AI models through high-performance APIs.", icon: "/assets/skills-logo/backend/fastapi.png" },
        { name: "REST API", description: "Connect applications through standardized endpoints.", icon: "/assets/skills-logo/backend/restapi.png" },
      ],
    },
    {
      id: "database",
      label: "Database",
      skills: [
        { name: "SQL Server", description: "Stored procedures, tuning and administration." },
        { name: "PostgreSQL", description: "Handle advanced relational database workloads.", icon: "/assets/skills-logo/backend/postgresql.png" },
        { name: "MySQL", description: "Manage structured relational databases efficiently.", icon: "/assets/skills-logo/backend/mysql.png" },
        { name: "Oracle", description: "Large-scale transaction processing." },
        { name: "MongoDB", description: "Store flexible NoSQL document-based data.", icon: "/assets/skills-logo/backend/mongodb.png" },
        { name: "Redis", description: "Caching and fast key-value storage." },
        { name: "ProxySQL & HAProxy", description: "High availability, load balancing and failover." },
        { name: "Firebase", description: "Integrate authentication, database, and hosting.", icon: "/assets/skills-logo/backend/firebase.png" },
      ],
    },
    {
      id: "infra",
      label: "Infrastructure & DevOps",
      skills: [
        { name: "Docker", description: "Containerizing applications for reliable deployments.", icon: "/assets/skills-logo/infra/docker.png" },
        { name: "Linux", description: "Manage servers and development environments.", icon: "/assets/skills-logo/infra/linux.png" },
        { name: "Nginx", description: "Serve applications with high-performance routing.", icon: "/assets/skills-logo/infra/nginx.png" },
        { name: "Git", description: "Track source code changes efficiently.", icon: "/assets/skills-logo/infra/git.png" },
        { name: "GitHub", description: "Collaborate and manage software projects.", icon: "/assets/skills-logo/infra/github.png" },
        { name: "GitHub Actions", description: "Automate build, testing, and deployment workflows.", icon: "/assets/skills-logo/infra/githubactions.png" },
        { name: "AWS S3", description: "Object storage for uploads, exports and backups." },
        { name: "Azure", description: "Deploy and manage cloud-based infrastructure.", icon: "/assets/skills-logo/infra/azure.png" },
        { name: "Vercel", description: "Deploy frontend applications with ease.", icon: "/assets/skills-logo/infra/vercel.png" },
        { name: "Cloudflare", description: "Improve security, DNS, and application performance.", icon: "/assets/skills-logo/infra/cloudflare.png" },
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
      slug: "lacima-telkomsel",
      title: "LACIMA Modernization",
      context: "Telkomsel project at PT Klik Digital Sinergi",
      period: "Oct 2024 – Nov 2024",
      category: "Backend",
      description:
        "Geolocation data platform for Telkomsel, migrated from Oracle stored procedures to Spring Boot services.",
      highlights: [
        "Moved complex business logic out of stored procedures into maintainable services.",
        "Designed REST APIs, batch processing and file ingestion for high-volume data.",
        "Tuned Oracle queries for large-scale transaction processing; shipped with Docker.",
      ],
      image: "/assets/Lacima.png",
      stack: ["Java Spring Boot", "JPA/Hibernate", "Oracle", "Stored Procedure", "Docker", "Nginx", "Linux", "Maven"],
    },
    {
      slug: "monster-backup",
      title: "Monster Backup",
      context: "Monster Data Asia product",
      period: "Dec 2023 – Jun 2024",
      category: "Fullstack",
      description:
        "Centralized backup automation platform with scheduling, monitoring, and cloud storage integration.",
      highlights: [
        "Dashboards for backup status, history, storage use and system health.",
        "REST APIs for schedules, retention policies and restore operations.",
        "PostgreSQL and MySQL backups to AWS S3 or local storage, with role-based access and alerts.",
      ],
      image: "/assets/Monster-Backup.png",
      stack: ["Nuxt.js", "Vue.js", "Pinia", "Axios", "Spring Boot", "JPA/Hibernate", "PostgreSQL", "Redis", "AWS S3", "Docker", "Nginx"],
    },
    {
      slug: "starabsen",
      title: "StarAbsen",
      context: "School attendance system, SMK Taruna Bhakti",
      period: "2023 – 2024",
      category: "Fullstack",
      description:
        "Attendance management for a vocational school, with face recognition and a Telegram bot connected to an LLM.",
      highlights: [
        "Led the team: requirements, task distribution and delivery.",
        "Designed MySQL schemas for students, attendance and reports; Laravel REST APIs.",
        "Built a PyTelegram bot integrated with the database and an LLM.",
      ],
      stack: ["Laravel", "PHP", "MySQL", "Python", "Flask", "PyTelegram Bot", "Face Recognition"],
    },
    {
      slug: "liberius",
      title: "Liberius",
      context: "Open-source lightweight PHP framework",
      period: "2023 – Present",
      category: "Backend",
      description: "A small MVC framework for PHP with its own routing, middleware and migrations.",
      highlights: [
        "Custom routing and middleware system.",
        "Database migrations for schema version control, plus reusable backend components.",
      ],
      stack: ["PHP", "MVC", "Routing", "Database Migration", "Bash"],
    },
    {
      slug: "e-commerce-dashboard",
      title: "E-Commerce Dashboard",
      category: "Fullstack",
      description: "Admin dashboard for managing products, orders, and customers.",
      image: "/assets/E-Commerce.png",
      stack: ["Nuxt.js", "Tailwind CSS", "Spring Boot", "PostgreSQL", "GitHub Actions", "Docker", "Nginx", "Vercel"],
    },
  ],

  education: [
    {
      school: "SMK Taruna Bhakti",
      major: "Software Engineering",
      period: "Graduated Jun 2024",
      location: "Depok, West Java",
      note: "Final score 82.5 / 100",
    },
  ],

  leadership: [
    {
      role: "Team Leader",
      organization: "StarAbsen school attendance project",
      period: "2023 – 2024",
      highlights: ["Coordinated requirements, task distribution and progress; owned architecture and database design."],
    },
    {
      role: "Head of Community",
      organization: "Student Discipline & Anti-Bullying Initiative (Revolutioner Block)",
      period: "2022 – 2023",
      highlights: ["Reduced bullying and radicalism among students by 30%; supported the student mural program."],
    },
  ],

  certifications: [
    "AWS Cloud Practitioner Essentials",
    "Cloud & Gen AI on AWS",
    "Google Cloud Architect & Professional",
    "BNSP Junior Web Developer",
    "IT Specialist: Database",
    "Linux Fundamental & Intermediate",
    "Network Fundamental",
    "DevOps Fundamental",
    "TOEIC",
    "Data Visualization",
    "Microsoft Excel 2019",
    "freeCodeCamp Responsive Web Design",
    "freeCodeCamp Relational Database",
    "Hacktoberfest",
  ],

  cv: {
    href: "/assets/document/CV_ATS_Lumi_Novri_Meckel_Latest.pdf",
    fileName: "CV_Lumi_Novri_Meckel.pdf",
  },

  allProjectsHref: "https://github.com/LumiNovryM?tab=repositories",
};

export function getSocial(id: Portfolio["socials"][number]["id"]) {
  return portfolio.socials.find((social) => social.id === id);
}
