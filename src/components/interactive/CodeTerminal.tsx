"use client";

import React, { useState, useEffect, useRef, KeyboardEvent } from "react";
import { Terminal, Shield, RefreshCw } from "lucide-react";

interface LogEntry {
  command?: string;
  output: string | React.ReactNode;
}

const COMMAND_LIST = {
  help: "Fetch list of operational directives.",
  about: "Output biographical summaries and developer profiles.",
  skills: "Print technical competencies matrix.",
  projects: "Display index of primary development portfolios.",
  contact: "Retrieve contact channels and operational coordinates.",
  clear: "Flush current standard output history buffers."
};

export function CodeTerminal() {
  const [history, setHistory] = useState<LogEntry[]>([
    {
      output: (
        <div className="space-y-1">
          <p className="text-zinc-500">Alex Thorne Neural Console v4.0.26 [Secure Connection]</p>
          <p className="text-zinc-400">Type <span className="text-neon-cyan font-bold">help</span> to scan available system commands.</p>
        </div>
      )
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [historyPointer, setHistoryPointer] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const terminalEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to end on log updates
  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const focusInput = () => {
    inputRef.current?.focus();
  };

  const handleCommandSubmit = (commandText: string) => {
    const cmd = commandText.trim().toLowerCase();
    let response: React.ReactNode = "";

    if (cmd) {
      setHistoryPointer((prev) => [...prev, commandText]);
      setHistoryIndex(-1);
    }

    switch (cmd) {
      case "help":
        response = (
          <div className="space-y-1.5 py-1">
            <p className="text-zinc-400 font-bold">Operational Directives Catalog:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-1 text-xs">
              {Object.entries(COMMAND_LIST).map(([c, desc]) => (
                <div key={c} className="flex space-x-2">
                  <span className="text-neon-cyan font-mono w-20 flex-shrink-0">{c}</span>
                  <span className="text-zinc-500">- {desc}</span>
                </div>
              ))}
            </div>
          </div>
        );
        break;

      case "about":
        response = (
          <div className="space-y-2 py-1 max-w-2xl leading-relaxed text-xs">
            <p className="text-white">
              <span className="text-neon-indigo font-bold">ALEX THORNE // BIOMETRICS:</span>
            </p>
            <p className="text-zinc-400">
              I am a Full-Stack Developer and AI Systems Engineer with a deep passion for building intelligent interactive tools. By day, I design deep learning architectures, vector pipelines, and responsive React engines. By night, I experiment with custom WebGL, Three.js shaders, and automated agent workflows.
            </p>
            <p className="text-zinc-500">
              My engineering philosophy focuses on high efficiency, crisp UX micro-animations, clean modular components, and optimal SEO indexation.
            </p>
          </div>
        );
        break;

      case "skills":
        response = (
          <div className="space-y-2 py-1 text-xs">
            <p className="text-white font-bold">Core Stack Competencies Matrix:</p>
            <div className="space-y-1 font-mono text-[11px]">
              <div>[ LANGUAGES  ] <span className="text-neon-cyan">TypeScript, Python, Go, C++, SQL</span></div>
              <div>[ FRONT-END  ] <span className="text-neon-indigo">React 19, Next.js 16/15, Tailwind v4, Framer Motion, GSAP</span></div>
              <div>[ BACK-END   ] <span className="text-neon-purple">Node.js, Express, FastAPI, PostgreSQL, Redis, Docker</span></div>
              <div>[ AI ENGINE  ] <span className="text-neon-emerald">OpenAI SDKs, LangChain, LlamaIndex, VectorDBs (Chroma/Pinecone)</span></div>
            </div>
            <p className="text-[10px] text-zinc-500">Telemetry values indicate stable operational capacities exceeding 94.8% efficiency.</p>
          </div>
        );
        break;

      case "projects":
        response = (
          <div className="space-y-2 py-1 text-xs">
            <p className="text-white font-bold">Featured Production Repositories:</p>
            <div className="space-y-2">
              <div>
                <span className="text-neon-cyan font-bold">/01. neural-core-agent</span>
                <span className="text-zinc-500 ml-2">| Intelligent autonomous execution node with custom tool routing.</span>
              </div>
              <div>
                <span className="text-neon-cyan font-bold">/02. quantum-webgl-engine</span>
                <span className="text-zinc-500 ml-2">| High-performance interactive 3D particle fluid simulator.</span>
              </div>
              <div>
                <span className="text-neon-cyan font-bold">/03. bento-flow-dashboard</span>
                <span className="text-zinc-500 ml-2">| Fully dynamic drag-and-drop workflow dashboard widget system.</span>
              </div>
            </div>
          </div>
        );
        break;

      case "contact":
        response = (
          <div className="space-y-1.5 py-1 text-xs leading-relaxed">
            <p className="text-white font-bold">Operational Coordinates:</p>
            <div>Email   : <span className="text-neon-cyan font-mono">alex@thorne.dev</span></div>
            <div>GitHub  : <span className="text-neon-indigo font-mono">github.com/alexthorne</span></div>
            <div>LinkedIn: <span className="text-neon-purple font-mono">linkedin.com/in/alexthorne</span></div>
            <p className="text-[10px] text-zinc-500 mt-2">Active frequencies: Mon-Fri, 0800 - 1800 UTC.</p>
          </div>
        );
        break;

      case "clear":
        setHistory([]);
        setInputValue("");
        return;

      case "":
        response = "";
        break;

      default:
        response = (
          <div className="text-red-400 font-mono text-xs flex items-center space-x-1.5 py-1">
            <Shield size={12} />
            <span>SHELL_ERR: Command &quot;{commandText}&quot; not indexed. Type &apos;help&apos; for list.</span>
          </div>
        );
    }

    setHistory((prev) => [...prev, { command: commandText, output: response }]);
    setInputValue("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      handleCommandSubmit(inputValue);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyPointer.length > 0) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < historyPointer.length) {
          setHistoryIndex(nextIndex);
          setInputValue(historyPointer[historyPointer.length - 1 - nextIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const nextIndex = historyIndex - 1;
      if (nextIndex >= 0) {
        setHistoryIndex(nextIndex);
        setInputValue(historyPointer[historyPointer.length - 1 - nextIndex]);
      } else {
        setHistoryIndex(-1);
        setInputValue("");
      }
    }
  };

  return (
    <div
      onClick={focusInput}
      className="glass-panel w-full rounded-xl overflow-hidden border border-zinc-800/60 shadow-2xl flex flex-col h-[350px] font-mono text-left select-text relative cursor-text group"
    >
      {/* Shell Header */}
      <div className="bg-zinc-950/80 px-4 py-2.5 border-b border-zinc-900 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          {/* Circular window widgets */}
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
          <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
          <span className="text-[10px] text-zinc-500 uppercase tracking-widest pl-2">shell@alexthorne:~</span>
        </div>
        <div className="text-zinc-600 hover:text-zinc-400 transition-colors">
          <Terminal size={12} />
        </div>
      </div>

      {/* Shell Output Viewport */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 scrollbar-none text-[11px] md:text-xs">
        {history.map((entry, idx) => (
          <div key={idx} className="space-y-1">
            {entry.command !== undefined && (
              <div className="flex items-center space-x-1.5 text-neon-cyan">
                <span className="text-zinc-600">&gt;</span>
                <span className="font-bold">{entry.command}</span>
              </div>
            )}
            <div className="text-zinc-300 font-sans">{entry.output}</div>
          </div>
        ))}
        <div ref={terminalEndRef} />
      </div>

      {/* Input Prompt Section */}
      <div className="bg-zinc-950/40 border-t border-zinc-900/60 p-3 flex items-center space-x-2">
        <span className="text-neon-cyan font-bold text-xs">guest@alexthorne:~$</span>
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          className="flex-1 bg-transparent border-none outline-none text-white text-xs font-mono font-bold caret-neon-cyan min-w-0"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck="false"
        />
        <span className="text-[9px] text-zinc-600 hidden md:inline">ENTER TO EXEC</span>
      </div>
    </div>
  );
}
