"use client";

import { useCallback, useEffect, useState } from "react";
import type { Profile } from "@/content/types";
import Intro from "@/components/intro/intro";
import LanguagePicker from "@/components/intro/language-picker";
import CharacterSelect from "@/components/select/character-select";
import {
  DEFAULT_LOCALE,
  isLocale,
  readSavedLocale,
  saveLocale,
  type Locale,
} from "@/lib/i18n/locale";

const INTRO_SEEN_KEY = "portfolio:intro-seen";

type Stage = "boot" | "language" | "intro" | "select";

/** Tebakan awal bahasa: pilihan terakhir, lalu bahasa browser. */
function guessLocale(): Locale {
  const saved = readSavedLocale();
  if (saved) return saved;
  return navigator.language.toLowerCase().startsWith("id")
    ? "id"
    : DEFAULT_LOCALE;
}

/**
 * Alur halaman pertama: Pilih bahasa -> Intro -> Character select.
 * Pilih bahasa + intro diputar sekali per sesi browser.
 * "/?select" langsung ke character select; "&lang=id" menentukan bahasanya.
 */
const Entry = ({ profiles }: { profiles: Record<Locale, Profile> }) => {
  const [stage, setStage] = useState<Stage>("boot");
  const [locale, setLocale] = useState<Locale>(DEFAULT_LOCALE);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      // sessionStorage diblokir: tetap putar intro
    }
    const params = new URLSearchParams(window.location.search);
    const fromUrl = params.get("lang");
    const initial = isLocale(fromUrl) ? fromUrl : guessLocale();
    if (isLocale(fromUrl)) saveLocale(fromUrl);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- baca storage & URL hanya bisa di client
    setLocale(initial);
    setStage(seen || params.has("select") ? "select" : "language");
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const changeLocale = useCallback((next: Locale) => {
    saveLocale(next);
    setLocale(next);
  }, []);

  const pickLocale = useCallback(
    (next: Locale) => {
      changeLocale(next);
      setStage("intro");
    },
    [changeLocale],
  );

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // abaikan
    }
    setStage("select");
  }, []);

  if (stage === "boot") return <div className="min-h-dvh bg-black" />;
  if (stage === "language")
    return (
      <LanguagePicker
        name={profiles[locale].name}
        initial={locale}
        onPick={pickLocale}
      />
    );
  if (stage === "intro")
    return (
      <Intro profile={profiles[locale]} locale={locale} onDone={finishIntro} />
    );
  return (
    <CharacterSelect
      name={profiles[locale].name}
      locale={locale}
      onLocaleChange={changeLocale}
    />
  );
};

export default Entry;
