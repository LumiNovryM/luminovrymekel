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
      title: "Websites & web apps",
      description:
        "Company profiles, landing pages, dashboards, admin panels and internal tools, built end to end with the backend and API behind them.",
      tools: ["Next.js", "React", "Vue / Nuxt", "Laravel", "ASP.NET"],
    },
    {
      id: "scraping",
      title: "Web scraping & automation",
      description:
        "Scripts that collect data from news sites, marketplaces or any web page and hand it back as clean Excel or CSV, with charts when you need them.",
      tools: ["Python", "Requests", "Trafilatura", "openpyxl", "Excel"],
    },
    {
      id: "data",
      title: "Data processing & statistics",
      description:
        "Cleaning survey or research data, computing indicators, and turning the result into tables and charts ready for a report.",
      tools: ["Stata", "Excel", "Python", "SQL"],
    },
    {
      id: "gis",
      title: "Maps & GIS",
      description:
        "Thematic and distribution maps per district or region, joined with your data and laid out print-ready as PDF or PNG.",
      tools: ["QGIS", "GeoPackage", "GADM", "Stata"],
    },
    {
      id: "ai",
      title: "AI agents & consulting",
      description:
        "Scoping and building AI assistants for customer service, CRM and marketing, connected to the tools your business already uses.",
      tools: ["OpenAI API", "Gemini API", "WhatsApp", "Python"],
    },
    {
      id: "assignments",
      title: "Assignments & documents",
      description:
        "Help with programming, data and office assignments, plus tidy Word and Excel work: formatting, templates, reports and batch documents.",
      tools: ["Word", "Excel", "Python", "C# / Java / PHP"],
    },
    {
      id: "design",
      title: "UI/UX, graphics & 3D",
      description:
        "Screens and design systems in Figma, graphics for social media, and 3D scene mockups with rendered animation in Blender.",
      tools: ["Figma", "Photoshop", "Illustrator", "Blender"],
    },
    {
      id: "database",
      title: "Database tuning & migration",
      description:
        "Slow queries, schema design, migrations, backups and high availability for SQL Server, PostgreSQL and MySQL.",
      tools: ["SQL Server", "PostgreSQL", "MySQL", "ProxySQL"],
    },
  ],

  freelance: {
    intro:
      "Besides my full-time role I take on freelance work: websites, scraping, data, maps, AI and help with assignments or documents. Send a short brief and I will reply with a scope, price and timeline.",
    languages: "Bahasa Indonesia & English",
    // Angka di sini harus bisa dibuktikan: tahun dari CV, jumlah job dari freelance.jobs,
    // jumlah project dari projects. Update kalau datanya bertambah.
    stats: [
      { value: "4+", label: "years building web apps" },
      { value: "3+", label: "years freelancing on Upwork" },
      { value: "8", label: "freelance jobs delivered" },
      { value: "15", label: "projects in this portfolio" },
    ],
    process: [
      { title: "Brief", detail: "Tell me what you need, the deadline and any files or examples. A few lines is enough." },
      { title: "Quote", detail: "I reply with the scope, price and timeline before any work starts." },
      { title: "Build", detail: "I work on it and send progress along the way so nothing is a surprise." },
      { title: "Handover", detail: "You get the final files and source, with revisions until it matches the brief." },
    ],
    jobs: [
      {
        code: "#008",
        title: "Instagram keyword scraper",
        field: "Web scraping & automation",
        summary:
          "A desktop app that collects Instagram posts per keyword and hashtag, follows the accounts behind them, and sorts every post into national or international.",
        deliverables: "Windows app with a one-click Excel export and charts",
        tools: ["Python", "Chrome automation", "Excel"],
        shots: [
          {
            src: "/assets/work/ig-scraper-results.webp",
            width: 1600,
            height: 855,
            alt: "Results screen of the scraper app: post totals, a national versus international split per keyword and per account type, and a top accounts table",
            caption: "Results: 2,382 posts sorted by keyword, origin and account type, ready to export",
          },
          {
            src: "/assets/work/ig-scraper-run.webp",
            width: 1600,
            height: 807,
            alt: "Run screen with four scraping stages, a live activity log and a daily quota bar",
            caption: "Run: four stages that can pause and resume, with a live log and a daily quota",
          },
          {
            src: "/assets/work/ig-scraper-login.webp",
            width: 1600,
            height: 853,
            alt: "Sign-in screen explaining the four steps: log in, set keywords, start, get Excel",
            caption: "Sign-in: a dedicated account, the password is never stored",
          },
        ],
      },
      {
        code: "#007",
        title: "Museum exhibition room in 3D",
        field: "UI/UX, graphics & 3D",
        summary: "Built a 3D mockup of a prehistoric museum gallery from a design proposal, with sea and swamp scenes.",
        deliverables: "Blender scenes and rendered animation clips",
        tools: ["Blender", "Python"],
        shots: [
          {
            src: "/assets/work/museum-walkthrough.webp",
            width: 1280,
            height: 720,
            alt: "3D render of a museum corridor with an underwater scene projected on the curved ceiling",
            caption: "Walkthrough of the gallery with the sea scene running on the ceiling screen",
          },
          {
            src: "/assets/work/museum-screens.webp",
            width: 1600,
            height: 1516,
            alt: "Three tall rendered frames: an ancient sea with a reef, a shark seen from below, and a grassland with pine trees",
            caption: "Frames from the animations made for the tall wall screens: sea, deep water, land",
          },
          {
            src: "/assets/work/museum-gallery.webp",
            width: 1600,
            height: 900,
            alt: "3D mockup of the exhibition room with a reef texture across the ceiling",
            caption: "Room mockup built from the design proposal",
          },
        ],
      },
      {
        code: "#006",
        title: "Google News scraper",
        field: "Web scraping & automation",
        summary:
          "Collects news by keyword and edition, follows each link to the original article, and can pause and resume.",
        deliverables: "Python tool with an Excel export and charts",
        tools: ["Python", "Requests", "Trafilatura", "openpyxl"],
      },
      {
        code: "#005",
        title: "Batch school report formatting",
        field: "Assignments & documents",
        summary: "Filled and formatted a set of student report documents from one Excel source to match reference files.",
        deliverables: "One formatted Word document per student",
        tools: ["Word", "Excel"],
      },
      {
        code: "#004",
        title: "Document control report",
        field: "Assignments & documents",
        summary: "Turned a document control template into a working report with the client's data and instructions.",
        deliverables: "Completed Excel workbook",
        tools: ["Excel"],
      },
      {
        code: "#003",
        title: "Mortality indicators in Stata",
        field: "Data processing & statistics",
        summary: "Computed mortality indicators from coded health data joined with population figures for a research project.",
        deliverables: "Stata do-files, datasets and result logs",
        tools: ["Stata"],
      },
      {
        code: "#002",
        title: "AI agent for CRM & marketing",
        field: "AI agents & consulting",
        summary:
          "Scoped an AI agent for a manufacturer selling through WhatsApp and online marketplaces, covering customer chats and marketing.",
        deliverables: "Requirements review and solution plan",
        tools: ["OpenAI API", "WhatsApp"],
      },
      {
        code: "#001",
        title: "Health facility & mortality map",
        field: "Maps & GIS",
        summary:
          "Mapped health facilities and causes of death per district, with top-10 charts by facility and gender for a city health study.",
        deliverables: "Print-ready map and chart layouts as PDF and PNG",
        tools: ["QGIS", "Stata", "Excel"],
        shots: [
          {
            src: "/assets/work/gis-map-overview.webp",
            width: 2000,
            height: 1414,
            alt: "Choropleth map of deaths per district with hospital and health centre points, a legend and a scale bar",
            caption: "Deaths per district with every hospital and health centre plotted",
          },
          {
            src: "/assets/work/gis-map-gender.webp",
            width: 2000,
            height: 1414,
            alt: "District map paired with a stacked bar chart of deaths by facility type and gender",
            caption: "Same base map, paired with a chart by facility type and gender",
          },
        ],
      },
    ],
  },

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
    {
      slug: "employee-management",
      title: "Employee Management",
      context: "Next.js frontend and .NET 8 API, two repositories",
      category: "Fullstack",
      description:
        "Employee management system with a responsive data table on top of a separate ASP.NET Core API.",
      highlights: [
        "Server-side pagination, search, sorting and filtering done in EF Core, so only the requested page leaves the database.",
        "Next.js 15 frontend with shadcn/ui and TanStack Table, detail views in a side sheet.",
        "API built with the repository and service layer patterns, AutoMapper and Swagger docs.",
      ],
      stack: ["Next.js 15", "React 19", "TypeScript", "shadcn/ui", "TanStack Table", "ASP.NET Core 8", "EF Core", "SQL Server"],
      href: "https://react-frontend-crud-base-model.vercel.app",
      repo: "https://github.com/LumiNovryM/react-frontend-crud-base-model",
    },
    {
      slug: "deverse",
      title: "Developer Universe",
      context: "Personal project",
      category: "Fullstack",
      description:
        "Deverse, a Discord-style community app with text chat, voice and video calls, screen sharing and file sending.",
      highlights: [
        "Realtime messaging with Socket.IO; calls and screen sharing on LiveKit.",
        "Auth with Clerk, file uploads with UploadThing, data in Prisma.",
      ],
      stack: ["Next.js", "TypeScript", "Prisma", "Socket.IO", "LiveKit", "Clerk", "UploadThing", "Tailwind CSS"],
      href: "https://developer-universe-web-app.vercel.app",
      repo: "https://github.com/LumiNovryM/Developer-Universe-Web-App",
    },
    {
      slug: "astra-ai",
      title: "ASTRA AI",
      context: "Personal AI assistant",
      category: "AI",
      description:
        "A personal AI assistant you talk to through Telegram or voice, connected to a local agent that can automate tasks on Windows.",
      highlights: [
        "GPT for conversation, Whisper for voice.",
        "Local agent for Windows automation, with MCP and LangChain workflows.",
      ],
      stack: ["Python", "Node.js", "OpenAI API", "Telegram Bot API", "Whisper", "MCP", "LangChain"],
      repo: "https://github.com/LumiNovryM/Astra-AI-Personal-Assistant",
    },
    {
      slug: "google-news-scraper",
      title: "Google News Scraper",
      context: "Scraping tool",
      category: "Automation",
      description:
        "Command-line tool that collects news by keyword, follows each link to the original article and exports the result to Excel with charts.",
      highlights: [
        "Three stages (collect, content, export) that can each stop and resume where they left off.",
        "Test mode for one month of data and a retry pass for failed articles.",
      ],
      stack: ["Python", "Requests", "Trafilatura", "openpyxl"],
      repo: "https://github.com/LumiNovryM/Scraping-Tools-For-Google-News",
    },
    {
      slug: "dotnet-auth-base",
      title: ".NET Auth Base Model",
      context: "Reusable starter",
      category: "Backend",
      description:
        "Starter for business apps: a .NET 8 REST API with authentication and a Blazor web UI, all running in Docker.",
      highlights: [
        "Clean architecture with repository pattern, dependency injection, FluentValidation and Serilog.",
        "JWT authentication and authorization, Swagger docs, SQL Server through EF Core.",
      ],
      stack: [".NET 8", "ASP.NET Core", "Blazor", "EF Core", "JWT", "SQL Server", "Docker"],
      repo: "https://github.com/LumiNovryM/Base-Model-Auth-Dotnet-App",
    },
    {
      slug: "assessment-app",
      title: "Assessment App",
      context: "Laravel web app",
      category: "Fullstack",
      description: "Online assessment app built with Laravel, safe against double submissions under load.",
      highlights: ["Race conditions handled with database transactions and row locking (SELECT … FOR UPDATE)."],
      stack: ["Laravel", "PHP", "Blade", "Sanctum"],
      href: "https://assessment-app-pink.vercel.app",
      repo: "https://github.com/LumiNovryM/assessment-app",
    },
    {
      slug: "lifeguidance",
      title: "LifeGuidance",
      context: "School counseling platform",
      category: "Fullstack",
      description:
        "Guidance and counseling service for schools: a web app as the main system and a mobile app for students.",
      highlights: [
        "Counseling sessions with teachers, realtime and email notifications.",
        "Master data with automatic import and export, soft delete and restore, user monitoring.",
      ],
      stack: ["Laravel", "MySQL", "Bootstrap", "SCSS", "JavaScript"],
      repo: "https://github.com/LumiNovryM/LifeGuidance",
    },
    {
      slug: "aplikasi-apotek",
      title: "Pharmacy App",
      context: "Desktop, mobile and API",
      category: "Fullstack",
      description:
        "Pharmacy system with a Windows desktop app and a Flutter mobile app, both connected to one ASP.NET Core API.",
      stack: ["C#", "WPF", "Flutter", "ASP.NET Core API", "SQL Server"],
      repo: "https://github.com/LumiNovryM/Aplikasi-Apotek",
    },
    {
      slug: "realtime-chat",
      title: "Realtime Chat App",
      context: "Laravel web app",
      category: "Fullstack",
      description: "Web chat app with realtime messages between users, built on Laravel and Pusher.",
      stack: ["Laravel", "PHP", "Pusher", "Chatify", "MySQL"],
      repo: "https://github.com/LumiNovryM/realtime-chat-app-laravel",
    },
    {
      slug: "innodb-backup",
      title: "MySQL InnoDB Cluster Backup",
      context: "Database tooling",
      category: "Backend",
      description: "Shell script that backs up a MySQL InnoDB Cluster, written during my database support work.",
      stack: ["Shell", "MySQL", "InnoDB Cluster", "Linux"],
      repo: "https://github.com/LumiNovryM/MEB-Backup-Script-MySQL-InnoDB",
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
