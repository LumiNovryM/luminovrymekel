import Image, { type StaticImageData } from "next/image";
import type { ThemeId } from "@/themes/registry";
import dune from "@/public/assets/previews/dune.webp";
import multiverse from "@/public/assets/previews/multiverse.webp";
import sasuke from "@/public/assets/previews/sasuke.webp";
import terminal from "@/public/assets/previews/terminal.webp";
import windowsXp from "@/public/assets/previews/windows-xp.webp";

/**
 * Preview tiap tema untuk intro & character select: screenshot asli dari temanya
 * (3200×2000), jadi yang dilihat pengunjung sama persis dengan yang mereka dapat.
 * Next/Image menyajikan ukuran yang pas, jadi thumbnail tetap ringan.
 *
 * Tema baru: ambil screenshot 1600×1000 @2x, simpan di public/assets/previews/<id>.webp.
 */
export const THEME_PREVIEWS: Record<ThemeId, StaticImageData> = {
  sasuke,
  "windows-xp": windowsXp,
  terminal,
  dune,
  multiverse,
};

const ThemePortrait = ({
  id,
  sizes = "100vw",
  priority = false,
}: {
  id: ThemeId;
  sizes?: string;
  priority?: boolean;
}) => (
  <Image
    src={THEME_PREVIEWS[id]}
    alt=""
    fill
    sizes={sizes}
    priority={priority}
    placeholder="blur"
    quality={85}
    className="object-cover object-center"
  />
);

export default ThemePortrait;
