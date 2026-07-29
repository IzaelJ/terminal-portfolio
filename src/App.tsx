import { useState, useEffect, useRef, useCallback, KeyboardEvent } from "react";
import { WELCOME_LINES, COMMANDS, NOT_FOUND, type OutputLine, type LineColor } from "./data";

interface HistoryEntry {
  type: "command" | "output" | "welcome";
  lines?: OutputLine[];
  command?: string;
}

// Strict grayscale ramp: #101010 → #353535 → #ebebeb
const COLOR_MAP: Record<LineColor, string> = {
  default:        "#ebebeb",
  white:          "#ebebeb",
  "green-bright": "#d4d4d4",
  green:          "#c0c0c0",
  cyan:           "#b0b0b0",
  yellow:         "#a8a8a8",
  blue:           "#989898",
  purple:         "#888888",
  red:            "#787878",
  dim:            "#484848",
};

function TerminalLine({ line }: { line: OutputLine }) {
  return (
    <div
      className="line-appear whitespace-pre font-mono text-sm leading-relaxed"
      style={{ color: COLOR_MAP[line.color ?? "default"] }}
    >
      {line.text || " "}
    </div>
  );
}

function Prompt() {
  return (
    <span style={{ color: "#a8a8a8" }}>~ &gt;</span>
  );
}

function CommandLine({ cmd }: { cmd: string }) {
  return (
    <div className="flex items-center gap-0 font-mono text-sm leading-relaxed whitespace-pre">
      <Prompt />
      <span style={{ color: "#ebebeb" }} className="ml-2">{cmd}</span>
    </div>
  );
}

const WELCOME_STATE = (): HistoryEntry[] => [
  {
    type: "welcome",
    lines: WELCOME_LINES.map((l) => ({ text: l.text, color: l.color })),
  },
  {
    type: "output",
    lines: COMMANDS["help"](),
  },
];

export default function App() {
  const [history, setHistory]           = useState<HistoryEntry[]>(WELCOME_STATE());
  const [input, setInput]               = useState("");
  const [cmdHistory, setCmdHistory]     = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const inputRef  = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => { scrollToBottom(); }, [history, scrollToBottom]);

  const runCommand = useCallback((raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) {
      setHistory((h) => [...h, { type: "command", command: "" }]);
      return;
    }
    if (cmd === "clear") {
      setHistory(WELCOME_STATE());
      return;
    }
    const handler = COMMANDS[cmd];
    const outputLines = handler ? handler() : NOT_FOUND(raw.trim());
    setHistory((h) => [
      ...h,
      { type: "command", command: raw.trim() },
      { type: "output", lines: outputLines },
    ]);
    setCmdHistory((h) => [raw.trim(), ...h]);
    setHistoryIndex(-1);
  }, []);

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      runCommand(input); setInput("");
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const next = Math.min(historyIndex + 1, cmdHistory.length - 1);
      setHistoryIndex(next); setInput(cmdHistory[next] ?? "");
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.max(historyIndex - 1, -1);
      setHistoryIndex(next); setInput(next === -1 ? "" : (cmdHistory[next] ?? ""));
    } else if (e.key === "Tab") {
      e.preventDefault();
      const match = Object.keys(COMMANDS).find((k) => k.startsWith(input.toLowerCase()));
      if (match) setInput(match);
    } else if (e.key === "l" && e.ctrlKey) {
      e.preventDefault();
      setHistory(WELCOME_STATE());
    }
  };

  return (
    <div
      className="flex flex-col h-screen w-screen"
      style={{
        fontFamily: "'JetBrains Mono', monospace",
        color: "#ebebeb",
        position: "relative",
        backgroundImage: "url('/src/imports/ChatGPT_Image_Jul_9__2026__05_25_19_PM.png')",
        // Slightly overscan the source artwork to crop out its baked-in grey frame.
        backgroundSize: "calc(100% + 28px) calc(100% + 28px)",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }}
      onClick={() => inputRef.current?.focus()}
    >
      {/* Terminal body */}
      <div
        className="flex-1 overflow-y-auto terminal-scrollbar px-6 py-6"
        style={{ background: "transparent", position: "relative", zIndex: 2 }}
      >
        {history.map((entry, i) => (
          <div key={i} style={i === 0 ? { marginTop: 10, marginBottom: 10 } : undefined}>
            {entry.type === "welcome" &&
              entry.lines?.map((line, j) => <TerminalLine key={j} line={line} />)}
            {entry.type === "command" && <CommandLine cmd={entry.command ?? ""} />}
            {entry.type === "output" &&
              entry.lines?.map((line, j) => <TerminalLine key={j} line={line} />)}
          </div>
        ))}

        {/* Live input line */}
        <div className="flex items-center font-mono text-sm leading-relaxed mt-0.5">
          <Prompt />
          <span style={{ color: "#ebebeb" }} className="ml-2 relative">
            <span>{input}</span>
            <span
              className="cursor-blink inline-block w-[2px] h-[13px] ml-px"
              style={{ background: "#ebebeb", verticalAlign: "text-bottom" }}
            />
          </span>
        </div>

        <input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          className="opacity-0 absolute w-0 h-0 pointer-events-none"
          autoFocus
          autoComplete="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="terminal input"
        />
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
