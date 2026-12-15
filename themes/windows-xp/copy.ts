import type { Locale } from "@/lib/i18n/locale";

/**
 * Teks UI tema Windows XP per bahasa. Kerangka OS (menubar File/Edit,
 * tombol "start") sengaja tetap Inggris supaya terasa seperti XP asli;
 * yang diterjemahkan adalah isi dan label yang dibaca pengunjung.
 */
export const COPY = {
  en: {
    places: {
      about: "About Me",
      services: "Services",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      pictures: "My Pictures",
      contact: "Contact",
    },
    hints: {
      about: "Who I am",
      services: "Hire me for a project",
      experience: "Where I've worked",
      skills: "What I work with",
      projects: "What I've built",
      pictures: "Freelance work, in pictures",
      contact: "Send me a message",
    },
    cvFile: "CV.pdf",
    readmeFile: "Readme.txt",
    recycleBin: "Recycle Bin",
    otherPlaces: "Other Places",
    details: "Details",
    system: "System",
    registeredTo: "Registered to",
    location: "Location:",
    email: "Email:",
    status: "Status:",
    summary: "Summary",
    eduCerts: "Education & certifications",
    experienceBtn: "Experience…",
    openCv: "Open CV",
    contactBtn: "Contact",
    hireTasks: "Hire Tasks",
    startProject: "Start a project",
    startProjectDots: "Start a project…",
    seePastWork: "See past work",
    howItWorks: "How it works",
    recentJobs: "Recent jobs (client names kept private)",
    roles: (n: number) => `${n} role(s)`,
    leadership: "Leadership",
    objects: (n: number, groups: number) => `${n} objects in ${groups} groups`,
    projectTasks: "Project Tasks",
    viewAllGithub: "View all on GitHub",
    projectsDetail: (n: number) => `${n} projects. Double-click to open.`,
    fileNotFound: "File not found.",
    pictureTasks: "Picture Tasks",
    slideShow: "View as a slide show",
    picturesDetail: (n: number, folders: number) =>
      `${n} pictures in ${folders} folders. Double-click to open. Client names kept private.`,
    previous: "Previous Image (Left Arrow)",
    next: "Next Image (Right Arrow)",
    pictureOf: (n: number, total: number) => `Picture ${n} of ${total}`,
    openOriginal: "Open original",
    openLive: "Open live",
    source: "Source",
    mailSubject: "Project inquiry",
    send: "Send",
    to: "To:",
    subject: "Subject:",
    message: "Message",
    messagePlaceholder: (first: string) =>
      `Hi ${first}, I'd like to build… Timeline: … Budget: …`,
    saveCopy: "Save a Copy…",
    openNewTab: "Open in new tab",
    readme: (first: string, availability: string) => `Welcome to ${first}'s PC.
${availability}.

Everything in my portfolio lives on this desktop:

  About Me ........ who I am
  Services ........ what I can build for you
  Experience ...... where I've worked
  Skills .......... what I work with
  Projects ........ what I've built
  My Pictures ..... freelance work, in pictures
  Contact ......... say hi
  CV.pdf .......... the printable version

Double-click an icon to open it (one tap on a phone).
Drag windows by their blue title bar.
The Start button has everything too, including other themes.

In a hurry? Start > Simple view.`,
    recycleEmpty: "The Recycle Bin is empty.",
    recycleJoke: "Old bugs were fixed, not deleted.",
    titles: {
      about: "System Properties: About Me",
      services: "Services",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      project: "Project",
      pictures: "My Pictures",
      viewer: "Picture and Fax Viewer",
      contact: "New Message",
      reader: "Reader",
      readme: "Readme.txt - Notepad",
      recycle: "Recycle Bin",
    },
    myCv: "My CV",
    helpSupport: "Help and Support",
    switchTo: (name: string) => `Switch to ${name}`,
    simpleView: "Simple view",
    otherLanguage: "Bahasa Indonesia",
    logOff: "Log Off",
    turnOff: "Turn Off Computer",
    welcome: "Welcome",
    tipCompact: "Tap an icon to open it. Everything is also in the Start menu.",
    tipDesktop:
      "Double-click an icon to open it. Drag windows by the title bar. Other themes live in the Start menu.",
    closeTip: "Close tip",
    safeToClose: "It's now safe to close this tab.",
    thanks: "Thanks for stopping by.",
    restart: "Restart",
    chooseTheme: "Choose another theme",
    bootWelcome: "welcome",
    edition: "Portfolio Edition",
    loading: "Loading",
    clickToSkip: "Click to skip",
  },
  id: {
    places: {
      about: "Tentang Saya",
      services: "Layanan",
      experience: "Pengalaman",
      skills: "Skill",
      projects: "Project",
      pictures: "Gambar Saya",
      contact: "Kontak",
    },
    hints: {
      about: "Siapa saya",
      services: "Pakai jasa saya",
      experience: "Tempat saya bekerja",
      skills: "Tools yang saya pakai",
      projects: "Yang sudah saya bangun",
      pictures: "Hasil freelance dalam gambar",
      contact: "Kirim pesan",
    },
    cvFile: "CV.pdf",
    readmeFile: "BacaSaya.txt",
    recycleBin: "Recycle Bin",
    otherPlaces: "Tempat Lain",
    details: "Detail",
    system: "Sistem",
    registeredTo: "Terdaftar atas nama",
    location: "Lokasi:",
    email: "Email:",
    status: "Status:",
    summary: "Ringkasan",
    eduCerts: "Pendidikan & sertifikasi",
    experienceBtn: "Pengalaman…",
    openCv: "Buka CV",
    contactBtn: "Kontak",
    hireTasks: "Tugas Rekrut",
    startProject: "Mulai project",
    startProjectDots: "Mulai project…",
    seePastWork: "Lihat karya sebelumnya",
    howItWorks: "Cara kerja",
    recentJobs: "Job terbaru (nama klien dirahasiakan)",
    roles: (n: number) => `${n} posisi`,
    leadership: "Kepemimpinan",
    objects: (n: number, groups: number) => `${n} objek dalam ${groups} grup`,
    projectTasks: "Tugas Project",
    viewAllGithub: "Lihat semua di GitHub",
    projectsDetail: (n: number) => `${n} project. Klik dua kali untuk membuka.`,
    fileNotFound: "File tidak ditemukan.",
    pictureTasks: "Tugas Gambar",
    slideShow: "Lihat sebagai slide show",
    picturesDetail: (n: number, folders: number) =>
      `${n} gambar dalam ${folders} folder. Klik dua kali untuk membuka. Nama klien dirahasiakan.`,
    previous: "Gambar Sebelumnya (Panah Kiri)",
    next: "Gambar Berikutnya (Panah Kanan)",
    pictureOf: (n: number, total: number) => `Gambar ${n} dari ${total}`,
    openOriginal: "Buka file asli",
    openLive: "Buka versi live",
    source: "Source",
    mailSubject: "Tanya project",
    send: "Kirim",
    to: "Kepada:",
    subject: "Subjek:",
    message: "Pesan",
    messagePlaceholder: (first: string) =>
      `Halo ${first}, saya mau bikin… Timeline: … Budget: …`,
    saveCopy: "Simpan Salinan…",
    openNewTab: "Buka di tab baru",
    readme: (
      first: string,
      availability: string,
    ) => `Selamat datang di PC milik ${first}.
${availability}.

Semua isi portfolio saya ada di desktop ini:

  Tentang Saya .... siapa saya
  Layanan ......... apa yang bisa saya buatkan
  Pengalaman ...... tempat saya bekerja
  Skill ........... tools yang saya pakai
  Project ......... yang sudah saya bangun
  Gambar Saya ..... hasil freelance dalam gambar
  Kontak .......... sapa saya
  CV.pdf .......... versi yang bisa dicetak

Klik dua kali ikon untuk membuka (sekali tap di HP).
Geser jendela lewat title bar biru.
Tombol Start juga berisi semuanya, termasuk tema lain.

Buru-buru? Start > Versi simpel.`,
    recycleEmpty: "Recycle Bin kosong.",
    recycleJoke: "Bug lama sudah diperbaiki, bukan dihapus.",
    titles: {
      about: "Properti Sistem: Tentang Saya",
      services: "Layanan",
      experience: "Pengalaman",
      skills: "Skill",
      projects: "Project",
      project: "Project",
      pictures: "Gambar Saya",
      viewer: "Picture and Fax Viewer",
      contact: "Pesan Baru",
      reader: "Reader",
      readme: "BacaSaya.txt - Notepad",
      recycle: "Recycle Bin",
    },
    myCv: "CV Saya",
    helpSupport: "Bantuan dan Dukungan",
    switchTo: (name: string) => `Pindah ke ${name}`,
    simpleView: "Versi simpel",
    otherLanguage: "English",
    logOff: "Log Off",
    turnOff: "Matikan Komputer",
    welcome: "Selamat datang",
    tipCompact: "Tap ikon untuk membuka. Semuanya juga ada di Start menu.",
    tipDesktop:
      "Klik dua kali ikon untuk membuka. Geser jendela lewat title bar. Tema lain ada di Start menu.",
    closeTip: "Tutup tips",
    safeToClose: "Sekarang tab ini aman untuk ditutup.",
    thanks: "Terima kasih sudah mampir.",
    restart: "Restart",
    chooseTheme: "Pilih tema lain",
    bootWelcome: "selamat datang",
    edition: "Portfolio Edition",
    loading: "Memuat",
    clickToSkip: "Klik untuk lewati",
  },
} satisfies Record<Locale, unknown>;

export type XpCopy = (typeof COPY)["en"];
