"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useReducedMotion } from "motion/react";
import type { ThemeProps } from "@/themes/types";
import { SELECT_HREF } from "@/themes/registry";
import BootScreen from "./boot-screen";
import Desktop from "./desktop";
import styles from "./xp.module.css";

/**
 * Tema Windows XP: boot -> welcome -> desktop.
 * Boot hanya diputar sekali per sesi browser.
 */

type Stage = "boot" | "welcome" | "desktop" | "shutdown";

const BOOTED_KEY = "portfolio:xp-booted";

const WindowsXpTheme = ({ data }: ThemeProps) => {
  const router = useRouter();
  const reduceMotion = useReducedMotion();
  const [stage, setStage] = useState<Stage>("boot");

  const toDesktop = useCallback(() => {
    try {
      window.sessionStorage.setItem(BOOTED_KEY, "1");
    } catch {
      // abaikan
    }
    setStage("desktop");
  }, []);

  useEffect(() => {
    if (stage !== "boot" && stage !== "welcome") return;
    let booted = false;
    try {
      booted = window.sessionStorage.getItem(BOOTED_KEY) === "1";
    } catch {
      // abaikan
    }
    const fast = booted || reduceMotion;
    const timer = window.setTimeout(
      () => (stage === "boot" && !fast ? setStage("welcome") : toDesktop()),
      stage === "boot" ? (fast ? 400 : 2600) : 900,
    );
    return () => window.clearTimeout(timer);
  }, [reduceMotion, stage, toDesktop]);

  if (stage === "shutdown") {
    return (
      <div className={styles.root}>
        <div className={styles.shutdown}>
          <p>It&apos;s now safe to close this tab.</p>
          <p style={{ color: "#c9c9c9", fontSize: 15 }}>Thanks for stopping by.</p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", justifyContent: "center" }}>
            <button type="button" className={styles.button} onClick={() => setStage("boot")}>
              Restart
            </button>
            <button type="button" className={styles.button} onClick={() => router.push(SELECT_HREF)}>
              Choose another theme
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {stage === "desktop" ? (
        <Desktop data={data} onLogOff={() => router.push(SELECT_HREF)} onShutdown={() => setStage("shutdown")} />
      ) : (
        <div className={styles.root}>
          <BootScreen
            stage={stage === "welcome" ? "welcome" : "boot"}
            owner={data.profile.name}
            onSkip={toDesktop}
          />
        </div>
      )}
      {/* Konten untuk mesin pencari & pembaca layar saat boot */}
      <h1 className="sr-only">
        {data.profile.name}, {data.profile.role}
      </h1>
    </>
  );
};

export default WindowsXpTheme;
