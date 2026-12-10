"use client";

import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { profile } from "@/data/profile";
import { completeInput, runCommand } from "./commands";

type Entry = {
  id: number;
  input?: string;
  output: ReactNode;
};

const PROMPT = "visitor@mary.os:~$";

const welcome = (
  <div className="flex flex-col gap-1">
    <p className="text-lilac">MARY.OS terminal · interface of {profile.name}</p>
    <p className="text-soft-purple/70">Type &quot;help&quot; to see available commands.</p>
  </div>
);

function longestCommonPrefix(values: string[]): string {
  return values.reduce((prefix, value) => {
    let length = 0;
    while (length < prefix.length && prefix[length] === value[length]) length++;
    return prefix.slice(0, length);
  });
}

export function Terminal() {
  const [entries, setEntries] = useState<Entry[]>([{ id: 0, output: welcome }]);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number | null>(null);
  const nextId = useRef(1);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (container) container.scrollTop = container.scrollHeight;
  }, [entries]);

  function append(entry: Omit<Entry, "id">) {
    const id = nextId.current++;
    setEntries((current) => [...current, { ...entry, id }]);
  }

  function submit() {
    const command = input.trim();
    setInput("");
    setHistoryIndex(null);

    if (!command) {
      append({ input: "", output: null });
      return;
    }

    const updatedHistory = [...history, command];
    setHistory(updatedHistory);

    if (command === "clear") {
      setEntries([]);
      return;
    }

    if (command === "history") {
      append({
        input: command,
        output: (
          <ol className="flex flex-col">
            {updatedHistory.map((item, index) => (
              <li key={index}>
                <span className="text-soft-purple/70">{index + 1}</span> {item}
              </li>
            ))}
          </ol>
        ),
      });
      return;
    }

    append({ input: command, output: runCommand(command) });
  }

  function browseHistory(direction: -1 | 1) {
    if (history.length === 0) return;
    const start = historyIndex ?? history.length;
    const index = Math.min(Math.max(start + direction, 0), history.length);
    setHistoryIndex(index === history.length ? null : index);
    setInput(history[index] ?? "");
  }

  function complete() {
    const matches = completeInput(input);
    if (matches.length === 1) {
      setInput(`${matches[0]} `);
    } else if (matches.length > 1) {
      setInput(longestCommonPrefix(matches));
      append({ input, output: <p className="text-soft-purple">{matches.join("   ")}</p> });
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Enter") {
      event.preventDefault();
      submit();
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      browseHistory(-1);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      browseHistory(1);
    } else if (event.key === "Tab" && input.trim()) {
      // Tab only completes when something is typed, so keyboard users can
      // still Tab out of an empty terminal.
      event.preventDefault();
      complete();
    } else if (event.key === "l" && event.ctrlKey) {
      event.preventDefault();
      setEntries([]);
    }
  }

  return (
    <div
      className="flex flex-col overflow-hidden rounded-2xl border border-dark-violet bg-void font-mono text-sm shadow-[0_0_40px_color-mix(in_oklab,var(--color-electric-violet)_15%,transparent)]"
      onClick={() => {
        if (!window.getSelection()?.toString()) inputRef.current?.focus();
      }}
    >
      <div className="flex items-center gap-2 border-b border-dark-violet bg-deep-space px-4 py-3">
        <span aria-hidden="true" className="size-3 rounded-full bg-dark-violet" />
        <span aria-hidden="true" className="size-3 rounded-full bg-dark-violet" />
        <span aria-hidden="true" className="size-3 rounded-full bg-electric-violet" />
        <span className="ml-2 text-xs text-soft-purple">mary.os — terminal</span>
      </div>

      <div
        ref={scrollRef}
        role="log"
        aria-live="polite"
        aria-label="Terminal output"
        className="flex h-[60vh] min-h-80 flex-col gap-3 overflow-y-auto p-4 leading-relaxed text-lilac/90 sm:p-6"
      >
        {entries.map((entry) => (
          <div key={entry.id} className="flex flex-col gap-1">
            {entry.input !== undefined && (
              <p>
                <span className="text-electric-violet">{PROMPT}</span> {entry.input}
              </p>
            )}
            {entry.output}
          </div>
        ))}

        <div className="flex items-center gap-2">
          <label htmlFor="terminal-input" className="shrink-0 text-electric-violet">
            {PROMPT}
            <span className="sr-only"> Terminal command</span>
          </label>
          <input
            ref={inputRef}
            id="terminal-input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            onKeyDown={handleKeyDown}
            autoComplete="off"
            autoCapitalize="off"
            autoCorrect="off"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent text-lilac caret-lilac outline-none"
          />
        </div>
      </div>
    </div>
  );
}
