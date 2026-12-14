"use client";

import { useCallback, useEffect, useState } from "react";
import type { Profile } from "@/content/types";
import Intro from "@/components/intro/intro";
import CharacterSelect from "@/components/select/character-select";

const INTRO_SEEN_KEY = "portfolio:intro-seen";

/**
 * Alur halaman pertama: Intro -> Character select.
 * Intro diputar sekali per sesi browser. "/?select" langsung ke character select.
 */
const Entry = ({ profile }: { profile: Profile }) => {
  const [stage, setStage] = useState<"boot" | "intro" | "select">("boot");

  useEffect(() => {
    let seen = false;
    try {
      seen = window.sessionStorage.getItem(INTRO_SEEN_KEY) === "1";
    } catch {
      // sessionStorage diblokir: tetap putar intro
    }
    const skip = new URLSearchParams(window.location.search).has("select");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- baca storage hanya bisa di client
    setStage(seen || skip ? "select" : "intro");
  }, []);

  const finishIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SEEN_KEY, "1");
    } catch {
      // abaikan
    }
    setStage("select");
  }, []);

  if (stage === "boot") return <div className="min-h-dvh bg-black" />;
  if (stage === "intro") return <Intro profile={profile} onDone={finishIntro} />;
  return <CharacterSelect name={profile.name} />;
};

export default Entry;
