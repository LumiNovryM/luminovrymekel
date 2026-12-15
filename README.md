This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## SEO

Semua pengaturan SEO ada di `lib/seo/`:

- `site.ts`: alamat situs, judul, deskripsi, keyword (EN & ID), helper `pageMetadata()` untuk canonical, hreflang, OpenGraph, Twitter.
- `json-ld.tsx`: structured data schema.org (WebSite, Person, ProfessionalService, ProfilePage). Tanpa nomor telepon, handle Threads, atau nama klien.
- `og-image.tsx`: gambar preview link 1200×630, disajikan di `/og/en.png` dan `/og/id.png`.

File otomatis: `/sitemap.xml`, `/robots.txt`, `/manifest.webmanifest`.

Dua root layout (`app/(en)` dan `app/(id)`) supaya halaman `/id/...` dikirim dengan `<html lang="id">` dari server. Karena itu 404 ada di `app/global-not-found.tsx`.

Env opsional di Vercel:

| Variabel | Isi |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Domain final kalau nanti pakai domain sendiri. Default `https://luminovrymekel.vercel.app` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Kode verifikasi Google Search Console (metode tag HTML) |
| `NEXT_PUBLIC_BING_SITE_VERIFICATION` | Kode verifikasi Bing Webmaster Tools |
