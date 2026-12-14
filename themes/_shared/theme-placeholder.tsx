import Link from "next/link";
import type { Portfolio } from "@/content/types";
import type { ThemeMeta } from "@/themes/types";
import { SIMPLE_VIEW_HREF } from "@/themes/registry";

/**
 * Tampilan sementara untuk tema yang belum dibangun.
 * Tetap memakai data asli supaya alur & lazy load bisa dites end-to-end.
 */
const ThemePlaceholder = ({ theme, data }: { theme: ThemeMeta; data: Portfolio }) => {
  return (
    <main
      className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 py-16 text-center"
      style={{ background: theme.preview.background, color: theme.preview.foreground }}
    >
      <span
        aria-hidden
        className="h-1.5 w-12 rounded-full"
        style={{ background: theme.preview.accent }}
      />
      <h1 className="text-3xl font-bold sm:text-4xl">Tema {theme.name} sedang dibangun</h1>
      <p className="max-w-md opacity-80">{theme.description}</p>
      <p className="max-w-md opacity-80">
        Sementara itu, kenalan dulu: <strong>{data.profile.name}</strong>, {data.profile.role}.
      </p>
      <Link
        href={SIMPLE_VIEW_HREF}
        className="rounded-full px-5 py-2.5 text-sm font-semibold"
        style={{ background: theme.preview.accent, color: theme.preview.background }}
      >
        Lihat versi simpel
      </Link>
    </main>
  );
};

export default ThemePlaceholder;
