"use client";

import Link from "next/link";
import Sharingan from "@/components/art/sharingan";
import { SIMPLE_VIEW_HREF, THEMES, themeHref } from "@/themes/registry";
import type { AppId } from "./apps";
import Icon, { type IconName } from "./icons";
import styles from "./xp.module.css";

type StartMenuProps = {
  name: string;
  onOpen: (app: AppId) => void;
  onLogOff: () => void;
  onShutdown: () => void;
  onClose: () => void;
};

const PROGRAMS: { app: AppId; label: string; hint: string; icon: IconName }[] = [
  { app: "about", label: "About Me", hint: "Who I am", icon: "about" },
  { app: "services", label: "Services", hint: "Hire me for a project", icon: "services" },
  { app: "experience", label: "Experience", hint: "Where I've worked", icon: "experience" },
  { app: "skills", label: "Skills", hint: "What I work with", icon: "skills" },
  { app: "projects", label: "Projects", hint: "What I've built", icon: "projects" },
  { app: "contact", label: "Contact", hint: "Send me a message", icon: "contact" },
];

const StartMenu = ({ name, onOpen, onLogOff, onShutdown, onClose }: StartMenuProps) => {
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
            <button key={item.app} type="button" role="menuitem" className={styles.startItem} onClick={() => onOpen(item.app)}>
              <Icon name={item.icon} />
              <span>
                <strong>{item.label}</strong>
                <small>{item.hint}</small>
              </span>
            </button>
          ))}
        </div>

        <div className={styles.startRight}>
          <button type="button" role="menuitem" className={styles.startItem} onClick={() => onOpen("cv")}>
            <Icon name="cv" />
            My CV
          </button>
          <button type="button" role="menuitem" className={styles.startItem} onClick={() => onOpen("readme")}>
            <Icon name="readme" />
            Help and Support
          </button>
          <div className={styles.startDivider} />
          {otherThemes.map((theme) => (
            <Link key={theme.id} href={themeHref(theme.id)} role="menuitem" className={styles.startItem} onClick={onClose}>
              <Icon name="themes" />
              Switch to {theme.name}
            </Link>
          ))}
          <Link href={SIMPLE_VIEW_HREF} role="menuitem" className={styles.startItem} onClick={onClose}>
            <Icon name="simple" />
            Simple view
          </Link>
        </div>
      </div>

      <footer className={styles.startFooter}>
        <button type="button" onClick={onLogOff}>
          <Icon name="logoff" />
          Log Off
        </button>
        <button type="button" onClick={onShutdown}>
          <Icon name="power" />
          Turn Off Computer
        </button>
      </footer>
    </div>
  );
};

export default StartMenu;
