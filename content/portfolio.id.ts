import { portfolio as en } from "./portfolio";
import type { Portfolio, Skill, WorkShot } from "./types";

/**
 * Versi Bahasa Indonesia dari content/portfolio.ts.
 *
 * Yang ditulis ulang di sini cuma teks. Link, ikon, gambar, nama tools,
 * dan urutan item tetap ikut versi Inggris, jadi kalau nambah project
 * atau skill: tambah di portfolio.ts dulu, lalu terjemahannya di sini.
 */

/**
 * Gambar job freelance: file dan ukurannya ikut versi Inggris,
 * yang diganti cuma alt dan caption (urutannya harus sama).
 */
function shotsFor(code: string, text: Pick<WorkShot, "alt" | "caption">[]): WorkShot[] {
  const shots = en.freelance.jobs.find((job) => job.code === code)?.shots ?? [];
  return shots.map((shot, index) => ({ ...shot, ...text[index] }));
}

/** Deskripsi skill per nama. Nama yang tidak ada di sini tetap pakai teks Inggris. */
const SKILL_COPY: Record<string, string> = {
  "React.js":
    "Bikin antarmuka interaktif dengan komponen yang bisa dipakai ulang.",
  "Next.js": "Framework utama untuk web app production.",
  "Vue.js": "Aplikasi web modern yang reaktif.",
  "Nuxt.js": "Aplikasi Vue dengan SSR untuk produk yang kritis buat bisnis.",
  TypeScript: "JavaScript yang rapi, aman tipe, dan gampang dikembangkan.",
  JavaScript: "Pengalaman web yang dinamis dan interaktif.",
  "Tailwind CSS": "Antarmuka responsif yang cepat dibangun.",
  "Kendo UI": "Grid dan form enterprise yang penuh data.",
  "Blazor Web UI": "Aplikasi interaktif dengan C# dan .NET.",
  "Framer Motion": "Animasi UI yang halus dan imersif.",
  HTML5: "Struktur konten web yang semantik dan aksesibel.",
  CSS3: "Layout web yang modern dan responsif.",
  "C#": "Bahasa utama untuk backend enterprise.",
  "ASP.NET Core": "Aplikasi backend kelas enterprise.",
  "ASP.NET MVC": "Web app enterprise yang dirender di server.",
  Dapper: "Akses data ke SQL yang cepat dan eksplisit.",
  NUnit: "Unit test untuk controller, service, dan alur bisnis.",
  "Spring Boot": "Service Java dengan JPA/Hibernate.",
  Laravel: "Sistem backend PHP yang solid.",
  "Node.js": "Aplikasi server-side yang gampang di-scale.",
  "Express.js": "REST API yang ringan dan cepat.",
  Python: "AI, otomasi, scraping, dan sistem pintar.",
  FastAPI: "Menyajikan model AI lewat API berperforma tinggi.",
  "REST API": "Menghubungkan aplikasi lewat endpoint standar.",
  "SQL Server": "Stored procedure, tuning, dan administrasi.",
  PostgreSQL: "Beban kerja database relasional tingkat lanjut.",
  MySQL: "Database relasional terstruktur yang efisien.",
  Oracle: "Pemrosesan transaksi skala besar.",
  MongoDB: "Data dokumen NoSQL yang fleksibel.",
  Redis: "Caching dan penyimpanan key-value yang cepat.",
  "ProxySQL & HAProxy": "High availability, load balancing, dan failover.",
  Firebase: "Autentikasi, database, dan hosting dalam satu paket.",
  Docker: "Kontainer aplikasi untuk deploy yang konsisten.",
  Linux: "Mengelola server dan environment development.",
  Nginx: "Menyajikan aplikasi dengan routing berperforma tinggi.",
  Git: "Melacak perubahan source code dengan rapi.",
  GitHub: "Kolaborasi dan pengelolaan project software.",
  "GitHub Actions": "Otomasi build, test, dan deploy.",
  "AWS S3": "Object storage untuk upload, export, dan backup.",
  Azure: "Deploy dan kelola infrastruktur cloud.",
  Vercel: "Deploy aplikasi frontend dengan mudah.",
  Cloudflare: "Keamanan, DNS, dan performa aplikasi.",
  Postman: "Testing dan dokumentasi endpoint API.",
  "OpenAI API": "Integrasi model GPT ke dalam aplikasi.",
  "Gemini API": "Fitur AI dengan model multimodal dari Google.",
  LangChain: "Orkestrasi alur LLM dan AI agent.",
  RAG: "Jawaban AI yang diperkaya pengetahuan dari luar.",
  "Prompt Engineering": "Merancang prompt supaya output AI konsisten.",
  MCP: "Menghubungkan model AI ke tools eksternal dengan aman.",
  "AI Agents": "AI agent yang bisa menjalankan tugas sendiri.",
  Codex: "Coding dan pengembangan software yang efisien.",
  "Claude Code": "Coding, debugging, dan navigasi codebase yang efisien.",
  Figma: "Desain alur UI, komponen, dan prototype.",
  "UI/UX Design": "Mengubah kebutuhan user jadi antarmuka yang jelas.",
  "Adobe Photoshop": "Edit dan olah visual untuk web dan sosial media.",
  "Adobe Illustrator": "Aset vektor, logo, dan ilustrasi.",
};

const SKILL_LABELS: Record<string, string> = {
  infra: "Infrastruktur & DevOps",
};

const translateSkill = (skill: Skill): Skill => ({
  ...skill,
  description: SKILL_COPY[skill.name] ?? skill.description,
});

/** Tools tiap service tetap sama dengan versi Inggris. */
const toolsOf = (id: Portfolio["services"][number]["id"]) =>
  en.services.find((service) => service.id === id)?.tools ?? [];

export const portfolioId: Portfolio = {
  ...en,

  profile: {
    ...en.profile,
    role: "Software Consultant · .NET Developer",
    secondaryRole: "UI/UX & Desain Grafis",
    tagline:
      "Saya merancang dan membangun web app untuk bisnis, dari database sampai piksel terakhir.",
    summary:
      "Software consultant dan .NET developer dengan pengalaman 4+ tahun membangun aplikasi web, termasuk 3+ tahun freelance untuk klien internasional di Upwork. Saya pegang project dari requirement dan desain Figma, lalu backend, database, sampai deploy.",
    location: "Depok, Indonesia",
    availability: "Menerima project freelance",
  },

  socials: en.socials,

  services: [
    {
      id: "web",
      title: "Website & web app",
      description:
        "Company profile, landing page, dashboard, admin panel, dan tools internal, dibangun utuh sampai backend dan API di belakangnya.",
      tools: toolsOf("web"),
    },
    {
      id: "scraping",
      title: "Web scraping & otomasi",
      description:
        "Script untuk mengambil data dari situs berita, marketplace, atau halaman web apa pun, lalu diserahkan rapi dalam Excel atau CSV, plus grafik kalau perlu.",
      tools: toolsOf("scraping"),
    },
    {
      id: "data",
      title: "Olah data & statistik",
      description:
        "Membersihkan data survei atau penelitian, menghitung indikator, dan menyajikan hasilnya dalam tabel dan grafik yang siap masuk laporan.",
      tools: toolsOf("data"),
    },
    {
      id: "gis",
      title: "Peta & GIS",
      description:
        "Peta tematik dan sebaran per kecamatan atau wilayah, digabung dengan data kamu, dengan layout siap cetak dalam PDF atau PNG.",
      tools: toolsOf("gis"),
    },
    {
      id: "ai",
      title: "AI agent & konsultasi",
      description:
        "Merancang dan membangun asisten AI untuk customer service, CRM, dan marketing, terhubung dengan tools yang sudah dipakai bisnismu.",
      tools: toolsOf("ai"),
    },
    {
      id: "assignments",
      title: "Joki tugas & dokumen",
      description:
        "Bantu tugas pemrograman, olah data, dan perkantoran, plus kerjaan Word dan Excel yang rapi: format, template, laporan, dan dokumen massal.",
      tools: toolsOf("assignments"),
    },
    {
      id: "design",
      title: "UI/UX, grafis & 3D",
      description:
        "Desain layar dan design system di Figma, konten grafis untuk sosial media, dan mockup ruangan 3D dengan animasi render di Blender.",
      tools: toolsOf("design"),
    },
    {
      id: "database",
      title: "Tuning & migrasi database",
      description:
        "Query lambat, desain skema, migrasi, backup, dan high availability untuk SQL Server, PostgreSQL, dan MySQL.",
      tools: toolsOf("database"),
    },
  ],

  freelance: {
    intro:
      "Di luar pekerjaan full-time, saya menerima freelance: website, scraping, olah data, peta, AI, sampai joki tugas dan dokumen. Kirim brief singkat, nanti saya balas dengan scope, harga, dan timeline.",
    languages: "Bahasa Indonesia & English",
    stats: [
      { value: "4+", label: "tahun membangun web app" },
      { value: "3+", label: "tahun freelance di Upwork" },
      { value: "8", label: "job freelance selesai" },
      { value: "15", label: "project di portfolio ini" },
    ],
    process: [
      {
        title: "Brief",
        detail:
          "Ceritakan kebutuhanmu, deadline, dan file atau contoh yang ada. Beberapa kalimat sudah cukup.",
      },
      {
        title: "Penawaran",
        detail:
          "Saya kirim scope, harga, dan timeline sebelum pekerjaan dimulai.",
      },
      {
        title: "Pengerjaan",
        detail:
          "Saya kerjakan dan kirim progres di tengah jalan, jadi tidak ada kejutan.",
      },
      {
        title: "Serah terima",
        detail:
          "Kamu terima file final dan source-nya, dengan revisi sampai sesuai brief.",
      },
    ],
    jobs: [
      {
        code: "#008",
        title: "Scraper keyword Instagram",
        field: "Web scraping & otomasi",
        summary:
          "Aplikasi desktop yang mengumpulkan post Instagram per keyword dan hashtag, menelusuri akun pengunggahnya, lalu memilah tiap post jadi nasional atau internasional.",
        deliverables: "Aplikasi Windows dengan export Excel dan grafik sekali klik",
        tools: ["Python", "Chrome automation", "Excel"],
        shots: shotsFor("#008", [
          {
            alt: "Layar hasil aplikasi scraper: total post, pembagian nasional dan internasional per keyword dan per tipe akun, serta tabel akun teratas",
            caption: "Hasil: 2.382 post dipilah per keyword, asal, dan tipe akun, siap di-export",
          },
          {
            alt: "Layar proses dengan empat tahap scraping, log aktivitas langsung, dan bar kuota harian",
            caption: "Proses: empat tahap yang bisa dijeda dan dilanjutkan, dengan log langsung dan kuota harian",
          },
          {
            alt: "Layar masuk yang menjelaskan empat langkah: login, atur keyword, mulai, dapat Excel",
            caption: "Masuk: pakai akun khusus, password tidak pernah disimpan",
          },
        ]),
      },
      {
        code: "#007",
        title: "Ruang pameran museum dalam 3D",
        field: "UI/UX, grafis & 3D",
        summary:
          "Membuat mockup 3D galeri museum prasejarah dari proposal desain, dengan adegan laut dan rawa.",
        deliverables: "Scene Blender dan klip animasi hasil render",
        tools: ["Blender", "Python"],
        shots: shotsFor("#007", [
          {
            alt: "Render 3D lorong museum dengan adegan bawah laut di layar langit-langit yang melengkung",
            caption: "Walkthrough galeri dengan adegan laut berjalan di layar langit-langit",
          },
          {
            alt: "Tiga frame render vertikal: laut purba dengan karang, hiu dilihat dari bawah, dan padang rumput dengan pohon pinus",
            caption: "Frame dari animasi untuk layar dinding vertikal: laut, laut dalam, daratan",
          },
          {
            alt: "Mockup 3D ruang pameran dengan tekstur karang di seluruh langit-langit",
            caption: "Mockup ruangan yang dibangun dari proposal desain",
          },
        ]),
      },
      {
        code: "#006",
        title: "Scraper Google News",
        field: "Web scraping & otomasi",
        summary:
          "Mengumpulkan berita per kata kunci dan edisi, membuka tiap link sampai artikel aslinya, dan bisa di-pause lalu dilanjutkan.",
        deliverables: "Tool Python dengan export Excel dan grafik",
        tools: ["Python", "Requests", "Trafilatura", "openpyxl"],
      },
      {
        code: "#005",
        title: "Format rapor sekolah massal",
        field: "Joki tugas & dokumen",
        summary:
          "Mengisi dan memformat sekumpulan dokumen rapor siswa dari satu sumber Excel agar sama dengan file referensi.",
        deliverables: "Satu dokumen Word rapi per siswa",
        tools: ["Word", "Excel"],
      },
      {
        code: "#004",
        title: "Laporan document control",
        field: "Joki tugas & dokumen",
        summary:
          "Mengubah template document control jadi laporan jadi, sesuai data dan instruksi dari klien.",
        deliverables: "Workbook Excel yang sudah lengkap",
        tools: ["Excel"],
      },
      {
        code: "#003",
        title: "Indikator kematian di Stata",
        field: "Olah data & statistik",
        summary:
          "Menghitung indikator kematian dari data kesehatan berkode yang digabung dengan data penduduk untuk sebuah penelitian.",
        deliverables: "Do-file Stata, dataset, dan log hasil",
        tools: ["Stata"],
      },
      {
        code: "#002",
        title: "AI agent untuk CRM & marketing",
        field: "AI agent & konsultasi",
        summary:
          "Merancang AI agent untuk produsen yang berjualan lewat WhatsApp dan marketplace, mencakup chat pelanggan dan marketing.",
        deliverables: "Kajian kebutuhan dan rencana solusi",
        tools: ["OpenAI API", "WhatsApp"],
      },
      {
        code: "#001",
        title: "Peta faskes & penyebab kematian",
        field: "Peta & GIS",
        summary:
          "Memetakan fasilitas kesehatan dan penyebab kematian per kecamatan, dengan grafik top-10 per faskes dan jenis kelamin untuk studi kesehatan kota.",
        deliverables: "Layout peta dan grafik siap cetak dalam PDF dan PNG",
        tools: ["QGIS", "Stata", "Excel"],
        shots: shotsFor("#001", [
          {
            alt: "Peta koroplet jumlah kematian per kecamatan dengan titik rumah sakit dan puskesmas, legenda, dan skala",
            caption: "Kematian per kecamatan dengan semua rumah sakit dan puskesmas dipetakan",
          },
          {
            alt: "Peta kecamatan berdampingan dengan grafik batang bertumpuk kematian per jenis faskes dan jenis kelamin",
            caption: "Peta dasar yang sama, dipasangkan dengan grafik per jenis faskes dan jenis kelamin",
          },
        ]),
      },
    ],
  },

  experience: [
    {
      ...en.experience[0],
      period: "Agu 2026 – Sekarang",
      highlights: [
        "Membangun dan merawat web app enterprise dengan C#, ASP.NET MVC, dan Kendo UI untuk master data, manajemen campaign, dan logistik.",
        "Merancang data access layer dengan Dapper dan SQL Server: stored procedure, transaksi, dan bulk upload lewat staging table.",
        "Merilis fitur download, upload, dan export template Excel di S3 dengan validasi dan error logging, dilengkapi test NUnit.",
        "Bekerja langsung dengan stakeholder klien untuk menerjemahkan kebutuhan bisnis jadi solusi teknis.",
      ],
    },
    {
      ...en.experience[1],
      period: "Okt 2025 – Mei 2026",
      highlights: [
        "Mengembangkan web app fullstack dengan C#, .NET Core, React, Next.js, dan Laravel.",
        "Merancang REST API dan service backend untuk aplikasi frontend dan integrasi pihak ketiga.",
        "Meningkatkan performa lewat tuning query, optimasi backend, dan rendering frontend yang lebih baik.",
      ],
    },
    {
      ...en.experience[2],
      period: "Jun 2024 – Okt 2025",
      location: "Jakarta Selatan (Hybrid)",
      highlights: [
        "Memimpin aplikasi SSR yang kritis untuk bisnis dengan Nuxt 3, Vue 3, dan Spring Boot di tim Agile.",
        "Membangun arsitektur frontend modular dengan komponen Vue dan composable yang bisa dipakai ulang.",
        "Merancang REST API .NET Core dengan autentikasi JWT serta tuning skema dan query SQL Server.",
      ],
    },
    {
      ...en.experience[3],
      period: "Feb 2024 – Jun 2024",
      location: "Jakarta Selatan",
      highlights: [
        "Administrasi SQL Server: backup, restore, keamanan, dan maintenance rutin.",
        "Optimasi query dan struktur supaya laporan dan transaksi lebih cepat.",
        "Menjalankan migrasi dan deploy di beberapa environment klien.",
      ],
    },
    {
      ...en.experience[4],
      role: "Jr. Support Engineer (Magang)",
      period: "Agu 2023 – Feb 2024",
      location: "Jakarta Selatan",
      highlights: [
        "Menerapkan setup database high availability dengan HAProxy dan ProxySQL untuk load balancing dan failover.",
        "Menangani insiden production dan memantau infrastruktur sebelum terjadi masalah.",
      ],
    },
    {
      ...en.experience[5],
      period: "Agu 2022 – Jan 2026",
      highlights: [
        "Menyelesaikan web app fullstack untuk klien internasional, utuh dari requirement sampai deploy.",
        "Merancang skema, logika bisnis, dan REST API dengan Laravel, React, Next.js, PHP, dan C#.",
      ],
    },
  ],

  skills: en.skills.map((category) => ({
    ...category,
    label: SKILL_LABELS[category.id] ?? category.label,
    skills: category.skills.map(translateSkill),
  })),

  projects: [
    {
      ...en.projects[0],
      context: "Project Telkomsel di PT Klik Digital Sinergi",
      period: "Okt 2024 – Nov 2024",
      description:
        "Platform data geolokasi untuk Telkomsel, dimigrasi dari stored procedure Oracle ke service Spring Boot.",
      highlights: [
        "Memindahkan logika bisnis yang rumit dari stored procedure ke service yang mudah dirawat.",
        "Merancang REST API, batch processing, dan ingest file untuk data bervolume besar.",
        "Tuning query Oracle untuk transaksi skala besar; dirilis dengan Docker.",
      ],
    },
    {
      ...en.projects[1],
      context: "Produk Monster Data Asia",
      period: "Des 2023 – Jun 2024",
      description:
        "Platform otomasi backup terpusat dengan penjadwalan, monitoring, dan integrasi cloud storage.",
      highlights: [
        "Dashboard status backup, riwayat, pemakaian storage, dan kesehatan sistem.",
        "REST API untuk jadwal, kebijakan retensi, dan proses restore.",
        "Backup PostgreSQL dan MySQL ke AWS S3 atau storage lokal, dengan akses berbasis role dan notifikasi.",
      ],
    },
    {
      ...en.projects[2],
      context: "Sistem absensi sekolah, SMK Taruna Bhakti",
      description:
        "Manajemen absensi untuk SMK, dengan face recognition dan bot Telegram yang terhubung ke LLM.",
      highlights: [
        "Memimpin tim: requirement, pembagian tugas, dan delivery.",
        "Merancang skema MySQL untuk siswa, absensi, dan laporan; REST API dengan Laravel.",
        "Membangun bot PyTelegram yang terhubung ke database dan LLM.",
      ],
    },
    {
      ...en.projects[3],
      context: "Framework PHP ringan, open source",
      period: "2023 – Sekarang",
      description:
        "Framework MVC kecil untuk PHP dengan routing, middleware, dan migrasi buatan sendiri.",
      highlights: [
        "Sistem routing dan middleware sendiri.",
        "Migrasi database untuk version control skema, plus komponen backend yang bisa dipakai ulang.",
      ],
    },
    {
      ...en.projects[4],
      description:
        "Dashboard admin untuk mengelola produk, pesanan, dan pelanggan.",
    },
    {
      ...en.projects[5],
      context: "Frontend Next.js dan API .NET 8, dua repository",
      description: "Sistem manajemen karyawan dengan tabel data responsif di atas API ASP.NET Core yang terpisah.",
      highlights: [
        "Pagination, pencarian, sorting, dan filter di sisi server lewat EF Core, jadi hanya halaman yang diminta yang keluar dari database.",
        "Frontend Next.js 15 dengan shadcn/ui dan TanStack Table, detail tampil di side sheet.",
        "API dengan pola repository dan service layer, AutoMapper, dan dokumentasi Swagger.",
      ],
    },
    {
      ...en.projects[6],
      context: "Project pribadi",
      description:
        "Deverse, aplikasi komunitas ala Discord dengan chat teks, panggilan suara dan video, share screen, dan kirim file.",
      highlights: [
        "Pesan realtime dengan Socket.IO; panggilan dan share screen lewat LiveKit.",
        "Autentikasi dengan Clerk, upload file dengan UploadThing, data lewat Prisma.",
      ],
    },
    {
      ...en.projects[7],
      context: "Asisten AI pribadi",
      description:
        "Asisten AI pribadi yang bisa diajak ngobrol lewat Telegram atau suara, terhubung ke agent lokal yang bisa mengotomasi tugas di Windows.",
      highlights: ["GPT untuk percakapan, Whisper untuk suara.", "Agent lokal untuk otomasi Windows, dengan alur MCP dan LangChain."],
    },
    {
      ...en.projects[8],
      context: "Tool scraping",
      description:
        "Tool command-line yang mengumpulkan berita per kata kunci, membuka tiap link sampai artikel aslinya, lalu export ke Excel beserta grafik.",
      highlights: [
        "Tiga tahap (collect, content, export) yang masing-masing bisa dihentikan dan dilanjutkan.",
        "Mode uji untuk data satu bulan dan proses ulang untuk artikel yang gagal.",
      ],
    },
    {
      ...en.projects[9],
      context: "Starter yang bisa dipakai ulang",
      description: "Starter untuk aplikasi bisnis: REST API .NET 8 dengan autentikasi dan web UI Blazor, semuanya jalan di Docker.",
      highlights: [
        "Clean architecture dengan repository pattern, dependency injection, FluentValidation, dan Serilog.",
        "Autentikasi dan otorisasi JWT, dokumentasi Swagger, SQL Server lewat EF Core.",
      ],
    },
    {
      ...en.projects[10],
      context: "Web app Laravel",
      description: "Aplikasi asesmen online dengan Laravel, aman dari submit ganda saat ramai.",
      highlights: ["Race condition ditangani dengan transaksi database dan row locking (SELECT … FOR UPDATE)."],
    },
    {
      ...en.projects[11],
      context: "Platform BK sekolah",
      description: "Layanan bimbingan dan konseling untuk sekolah: web app sebagai sistem utama dan aplikasi mobile untuk siswa.",
      highlights: [
        "Sesi konseling dengan guru, notifikasi realtime dan email.",
        "Master data dengan import dan export otomatis, soft delete dan restore, serta monitoring user.",
      ],
    },
    {
      ...en.projects[12],
      title: "Aplikasi Apotek",
      context: "Desktop, mobile, dan API",
      description: "Sistem apotek dengan aplikasi desktop Windows dan aplikasi mobile Flutter, keduanya terhubung ke satu API ASP.NET Core.",
    },
    {
      ...en.projects[13],
      context: "Web app Laravel",
      description: "Aplikasi chat web dengan pesan realtime antar pengguna, dibangun dengan Laravel dan Pusher.",
    },
    {
      ...en.projects[14],
      context: "Tooling database",
      description: "Script shell untuk backup MySQL InnoDB Cluster, dibuat saat bekerja di support database.",
    },
  ],

  education: [
    {
      ...en.education[0],
      major: "Rekayasa Perangkat Lunak",
      period: "Lulus Jun 2024",
      location: "Depok, Jawa Barat",
      note: "Nilai akhir 82,5 / 100",
    },
  ],

  leadership: [
    {
      ...en.leadership[0],
      organization: "Project absensi sekolah StarAbsen",
      highlights: [
        "Mengoordinasi requirement, pembagian tugas, dan progres; memegang arsitektur dan desain database.",
      ],
    },
    {
      ...en.leadership[1],
      role: "Ketua Komunitas",
      organization:
        "Gerakan Disiplin Siswa & Anti-Bullying (Revolutioner Block)",
      highlights: [
        "Menurunkan kasus bullying dan radikalisme di kalangan siswa sebesar 30%; mendukung program mural siswa.",
      ],
    },
  ],

  certifications: en.certifications,
  cv: en.cv,
  allProjectsHref: en.allProjectsHref,
};
