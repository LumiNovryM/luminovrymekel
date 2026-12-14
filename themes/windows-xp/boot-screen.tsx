"use client";

import { useEffect } from "react";
import { useCopy } from "@/lib/i18n/locale-context";
import { COPY } from "./copy";
import styles from "./xp.module.css";

/**
 * Layar boot + "welcome". Klik atau tekan tombol apa saja untuk lewati.
 */
const BootScreen = ({
  stage,
  owner,
  onSkip,
}: {
  stage: "boot" | "welcome";
  owner: string;
  onSkip: () => void;
}) => {
  const t = useCopy(COPY);
  useEffect(() => {
    const onKey = () => onSkip();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onSkip]);

  if (stage === "welcome") {
    return (
      <div className={styles.welcome} onClick={onSkip} role="presentation">
        {t.bootWelcome}
      </div>
    );
  }

  return (
    <div className={styles.boot} onClick={onSkip} role="presentation">
      <div className={styles.bootMark}>
        <p className={styles.wordmark}>
          Lumi<sup>xp</sup>
          <small>{t.edition}</small>
        </p>
        <div className={styles.progress} aria-label={t.loading}>
          <div className={styles.progressBlocks}>
            <span />
            <span />
            <span />
          </div>
        </div>
      </div>
      <div className={styles.bootFooter}>
        <span>Copyright © {owner}</span>
        <span>{t.clickToSkip}</span>
      </div>
    </div>
  );
};

export default BootScreen;
