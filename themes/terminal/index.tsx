"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { ThemeProps } from "@/themes/types";
import { SELECT_HREF, SIMPLE_VIEW_HREF, themeHref } from "@/themes/registry";
import { COMMANDS, Cmd, NotFound, TerminalContext, complete } from "./commands";
import styles from "./crt.module.css";
import { vt } from "./fonts";

/**
 * Tema Terminal: portfolio sebagai shell.
 * Ketik command atau klik kata yang digarisbawahi. Tab = complete, ↑/↓ = history,
 * Ctrl+L = clear, Ctrl+C = batalkan baris.
 */

type Entry = { id: number; input?: string; output: ReactNode };

const QUICK = ["help", "services", "jobs", "projects", "hire", "about", "experience", "skills", "cv", "themes"];

const Prompt = () => (
  <span className="shrink-0 select-none">
    <span className="text-[#c6ffcf]">lumi@portfolio</span>
    <span className="text-[#3f9a5a]">:</span>
    <span className="text-[#7dffa0]">~</span>
    <span className="text-[#3f9a5a]">{"\u00a0$\u00a0"}</span>
  </span>
);

const NOOP = () => {};

/** Layar pembuka: neofetch + petunjuk */
const welcomeEntries = (data: ThemeProps["data"]): Entry[] => [
  {
    id: 0,
    input: "neofetch",
    output: (
      <div className="grid gap-3">
        {COMMANDS.neofetch.run({
          data,
          args: [],
          history: [],
          clear: NOOP,
          goTheme: NOOP,
          goSimple: NOOP,
          goSelect: NOOP,
        })}
        <p>
          Need something built? Try <Cmd run="services" /> or <Cmd run="hire" />. Type <Cmd run="help" /> for
          everything else, or click any underlined word.
        </p>
      </div>
    ),
  },
];

const TerminalTheme = ({ data }: ThemeProps) => {
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const [value, setValue] = useState("");
  const [entries, setEntries] = useState<Entry[]>(() => welcomeEntries(data));
  const [history, setHistory] = useState<string[]>([]);
  const [cursor, setCursor] = useState<number | null>(null);

  const push = useCallback((entry: Omit<Entry, "id">) => {
    setEntries((prev) => [...prev, { ...entry, id: nextId.current++ }]);
  }, []);

  const execute = useCallback(
    (raw: string) => {
      const input = raw.trim();
      setValue("");
      setCursor(null);
      if (!input) {
        push({ input: "", output: null });
        return;
      }
      const nextHistory = [...history, input];
      setHistory(nextHistory);

      const [name, ...args] = input.split(/\s+/);
      const command = COMMANDS[name.toLowerCase()];
      if (!command) {
        push({ input, output: <NotFound name={name} /> });
        return;
      }
      let cleared = false;
      const output = command.run({
        data,
        args,
        history: nextHistory,
        clear: () => {
          cleared = true;
        },
        goTheme: (id) => router.push(themeHref(id)),
        goSimple: () => router.push(SIMPLE_VIEW_HREF),
        goSelect: () => router.push(SELECT_HREF),
      });
      if (cleared) {
        setEntries([]);
        return;
      }
      push({ input, output });
    },
    [data, history, push, router],
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end" });
  }, [entries]);

  useEffect(() => {
    // fokus otomatis hanya di perangkat dengan mouse (di HP keyboard jangan langsung muncul)
    if (window.matchMedia("(pointer: fine)").matches) inputRef.current?.focus();
  }, []);

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (history.length === 0) return;
      const next = cursor === null ? history.length - 1 : Math.max(0, cursor - 1);
      setCursor(next);
      setValue(history[next]);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (cursor === null) return;
      const next = cursor + 1;
      if (next >= history.length) {
        setCursor(null);
        setValue("");
      } else {
        setCursor(next);
        setValue(history[next]);
      }
    } else if (event.key === "Tab") {
      event.preventDefault();
      const result = complete(value, data);
      setValue(result.value);
      if (result.options.length > 1) {
        push({ input: value, output: <p className="text-[#3f9a5a]">{result.options.join("   ")}</p> });
      }
    } else if (event.ctrlKey && event.key.toLowerCase() === "l") {
      event.preventDefault();
      setEntries([]);
    } else if (event.ctrlKey && event.key.toLowerCase() === "c") {
      if (window.getSelection()?.toString()) return; // biarkan copy biasa
      event.preventDefault();
      push({ input: `${value}^C`, output: null });
      setValue("");
    }
  };

  return (
    <TerminalContext.Provider value={{ execute }}>
      <div className={`${styles.room} ${vt.variable} font-[family-name:var(--font-vt)] text-[19px] leading-[1.25] sm:text-[22px]`}>
        <h1 className="sr-only">
          {data.profile.name}, {data.profile.role}
        </h1>
        <div className={styles.bezel}>
          <div className={styles.screen}>
            {/* Baris status */}
            <header className={styles.status}>
              <span className="truncate">LUMI-PORTFOLIO  TTY1</span>
              <span className="flex shrink-0 gap-5">
                <a href={SIMPLE_VIEW_HREF} className="hidden sm:inline">
                  SIMPLE VIEW
                </a>
                <a href={SELECT_HREF}>SWITCH THEME</a>
              </span>
            </header>

            {/* Output */}
            <main
              className="relative z-[1] min-h-0 flex-1 overflow-y-auto px-4 py-4 sm:px-7 sm:py-5"
              onClick={() => {
                if (!window.getSelection()?.toString()) inputRef.current?.focus({ preventScroll: true });
              }}
            >
              <div className="grid gap-4">
                {entries.map((entry) => (
                  <section key={entry.id} className="grid gap-1">
                    {entry.input !== undefined && (
                      <p className="flex flex-wrap">
                        <Prompt />
                        <span className="break-all">{entry.input}</span>
                      </p>
                    )}
                    {entry.output && <div className="min-w-0">{entry.output}</div>}
                  </section>
                ))}

                {/* Baris input dengan kursor blok */}
                <form
                  className="flex items-center"
                  onSubmit={(event) => {
                    event.preventDefault();
                    execute(value);
                  }}
                >
                  <label htmlFor="terminal-input">
                    <Prompt />
                    <span className="sr-only">Command</span>
                  </label>
                  <span className="relative min-w-0 flex-1">
                    <span aria-hidden className="whitespace-pre">
                      {value}
                      <span className={styles.cursor} />
                    </span>
                    <input
                      id="terminal-input"
                      ref={inputRef}
                      value={value}
                      onChange={(event) => {
                        setValue(event.target.value);
                        setCursor(null);
                      }}
                      onKeyDown={onKeyDown}
                      autoComplete="off"
                      autoCapitalize="off"
                      autoCorrect="off"
                      spellCheck={false}
                      enterKeyHint="send"
                      className={`${styles.input} absolute inset-0 w-full bg-transparent text-[16px] text-transparent outline-none`}
                    />
                  </span>
                </form>
                <div ref={bottomRef} />
              </div>
            </main>

            {/* Command cepat, gaya tombol fungsi terminal lama */}
            <nav
              aria-label="Quick commands"
              className="relative z-[1] flex shrink-0 gap-2 overflow-x-auto border-t border-[#8dffaa]/25 px-3 py-2 sm:px-6"
            >
              {QUICK.map((command, index) => (
                <button key={command} type="button" onClick={() => execute(command)} className={styles.key}>
                  <b>F{index + 1}</b>
                  {command.toUpperCase()}
                </button>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </TerminalContext.Provider>
  );
};

export default TerminalTheme;
