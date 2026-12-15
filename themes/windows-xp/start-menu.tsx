"use client";

import Link from "next/link";
import Sharingan from "@/components/art/sharingan";
import { useCopy, useLocale } from "@/lib/i18n/locale-context";
import { otherLocale } from "@/lib/i18n/locale";
import { THEMES, simpleHref, themeHref } from "@/themes/registry";
import type { AppId } from "./apps";
import { COPY } from "./copy";
import Icon, { type IconName } from "./icons";
import styles from "./xp.module.css";

type StartMenuProps = {
  name: string;
  onOpen: (app: AppId) => void;
  onLogOff: () => void;
  onShutdown: () => void;
  onClose: () => void;
};

const PROGRAMS: {
  app:
    | "about"
    | "services"
    | "experience"
    | "skills"
    | "projects"
    | "pictures"
    | "contact";
  icon: IconName;
}[] = [
  { app: "about", icon: "about" },
  { app: "services", icon: "services" },
  { app: "experience", icon: "experience" },
  { app: "skills", icon: "skills" },
  { app: "projects", icon: "projects" },
  { app: "pictures", icon: "pictures" },
  { app: "contact", icon: "contact" },
];

const StartMenu = ({
  name,
  onOpen,
  onLogOff,
  onShutdown,
  onClose,
}: StartMenuProps) => {
  const t = useCopy(COPY);
  const locale = useLocale();
  const other = otherLocale(locale);
  const otherThemes = THEMES.filter((theme) => theme.id !== "windows-xp");

  return (
    <div className={styles.startMenu} role="menu" aria-label="Start menu">
      <header className={styles.startHeader}>
        <span className={styles.avatar}>
          <Sharingan spin="none" style={{ width: 38, height: 38 }} />
        </span>
        {name}
      </header>

      <div className={styles.startColumns}>
        <div className={styles.startLeft}>
          {PROGRAMS.map((item) => (
            <button
              key={item.app}
              type="button"
              role="menuitem"
              className={styles.startItem}
              onClick={() => onOpen(item.app)}
            >
              <Icon name={item.icon} />
              <span>
                <strong>{t.places[item.app]}</strong>
                <small>{t.hints[item.app]}</small>
              </span>
            </button>
          ))}
        </div>

        <div className={styles.startRight}>
          <button
            type="button"
            role="menuitem"
            className={styles.startItem}
            onClick={() => onOpen("cv")}
          >
            <Icon name="cv" />
            {t.myCv}
          </button>
          <button
            type="button"
            role="menuitem"
            className={styles.startItem}
            onClick={() => onOpen("readme")}
          >
            <Icon name="readme" />
            {t.helpSupport}
          </button>
          <div className={styles.startDivider} />
          {otherThemes.map((theme) => (
            <Link
              key={theme.id}
              href={themeHref(theme.id, locale)}
              role="menuitem"
              className={styles.startItem}
              onClick={onClose}
            >
              <Icon name="themes" />
              {t.switchTo(theme.name)}
            </Link>
          ))}
          <Link
            href={simpleHref(locale)}
            role="menuitem"
            className={styles.startItem}
            onClick={onClose}
          >
            <Icon name="simple" />
            {t.simpleView}
          </Link>
          <Link
            href={themeHref("windows-xp", other)}
            hrefLang={other}
            role="menuitem"
            className={styles.startItem}
            onClick={onClose}
          >
            <Icon name="themes" />
            {t.otherLanguage}
          </Link>
        </div>
      </div>

      <footer className={styles.startFooter}>
        <button type="button" onClick={onLogOff}>
          <Icon name="logoff" />
          {t.logOff}
        </button>
        <button type="button" onClick={onShutdown}>
          <Icon name="power" />
          {t.turnOff}
        </button>
      </footer>
    </div>
  );
};

export default StartMenu;
