/**
 * Bentuk data portfolio. Semua tema membaca data lewat tipe ini,
 * jadi tambah field di sini dulu sebelum dipakai di tema mana pun.
 */

export type SocialLink = {
  id: "github" | "linkedin" | "email" | "website" | "dribbble" | "behance";
  label: string;
  href: string;
  /** Teks pendek yang enak ditampilkan, mis. "github.com/LumiNovryM" */
  handle: string;
};

export type Profile = {
  name: string;
  /** Jabatan utama, tampil paling besar */
  role: string;
  /** Skill sampingan, mis. design */
  secondaryRole: string;
  /** Satu kalimat headline */
  tagline: string;
  /** Paragraf pendek untuk section About */
  summary: string;
  location: string;
  email: string;
  availability: string;
  /** Path foto/avatar netral (bukan aset khusus tema) */
  avatar?: string;
};

export type Experience = {
  company: string;
  role: string;
  /** Teks bebas, mis. "Jan 2024 – Sekarang" */
  period: string;
  location?: string;
  highlights: string[];
  stack?: string[];
};

export type Skill = {
  name: string;
  description: string;
  /** Path ikon di /public, opsional */
  icon?: string;
};

export type SkillCategory = {
  id: "frontend" | "backend" | "database" | "infra" | "ai" | "design";
  label: string;
  skills: Skill[];
};

export type Project = {
  slug: string;
  title: string;
  category: "Fullstack" | "Backend" | "Frontend" | "Design" | "AI" | "Automation" | "Mobile";
  /** Untuk siapa / konteks project, mis. "Telkomsel via PT Klik Digital Sinergi" */
  context?: string;
  period?: string;
  description: string;
  /** Poin detail (opsional), tampil di halaman detail / versi simpel */
  highlights?: string[];
  /** Screenshot di /public. Kosong = tema menampilkan sampul buatan sendiri */
  image?: string;
  stack: string[];
  href?: string;
  repo?: string;
};

export type Service = {
  id: "web" | "scraping" | "data" | "gis" | "ai" | "design" | "assignments" | "database";
  title: string;
  description: string;
  tools: string[];
};

/**
 * Satu gambar hasil kerja freelance (screenshot, render, peta).
 * File ada di public/assets/work, sudah webp dan sudah di-blur
 * bagian yang menyangkut data klien atau orang lain.
 */
export type WorkShot = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Satu kalimat pendek di bawah gambar */
  caption: string;
};

/** Satu job freelance yang sudah selesai. Tanpa nama klien. */
export type FreelanceJob = {
  /** Nomor urut job, mis. "#006" */
  code: string;
  title: string;
  /** Jenis pekerjaan, cocok dengan judul salah satu service */
  field: string;
  summary: string;
  /** Hasil yang diserahkan ke klien */
  deliverables: string;
  tools: string[];
  /** Bukti visual. Gambar pertama dipakai sebagai sampul. Kosong = job tidak tampil di galeri */
  shots?: WorkShot[];
};

export type FreelanceStep = {
  title: string;
  detail: string;
};

/** Satu angka rekam jejak. Harus bisa dibuktikan (CV, job, project). */
export type FreelanceStat = {
  value: string;
  label: string;
};

export type Freelance = {
  intro: string;
  /** Bahasa yang dipakai dengan klien */
  languages: string;
  /** Rekam jejak dalam angka, pengganti testimoni sampai ada kutipan klien */
  stats: FreelanceStat[];
  process: FreelanceStep[];
  jobs: FreelanceJob[];
};

export type Education = {
  school: string;
  major: string;
  period: string;
  location?: string;
  note?: string;
};

export type Leadership = {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
};

export type Portfolio = {
  profile: Profile;
  socials: SocialLink[];
  /** Jasa freelance yang ditawarkan */
  services: Service[];
  /** Detail freelance: cara kerja + job yang sudah selesai */
  freelance: Freelance;
  experience: Experience[];
  skills: SkillCategory[];
  projects: Project[];
  education: Education[];
  leadership: Leadership[];
  certifications: string[];
  cv: {
    href: string;
    fileName: string;
  };
  /** Link "lihat semua project" */
  allProjectsHref: string;
};
