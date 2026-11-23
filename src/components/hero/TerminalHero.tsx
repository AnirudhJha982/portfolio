"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Terminal as TerminalIcon,
  RotateCcw,
  Copy,
  Check,
  Cpu,
  Layers,
  Sparkles,
  ExternalLink,
  Code2,
  CheckCircle2,
} from "lucide-react";

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export function TerminalHero({
  onOpenResume,
  onOpenContact,
}: {
  onOpenResume?: () => void;
  onOpenContact?: () => void;
}) {
  const [activeTab, setActiveTab] = useState<"terminal" | "stack" | "metrics">("terminal");
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const initialHistory: CommandHistory[] = [
    {
      command: "init-profile --quick",
      output: (
        <div className="space-y-1.5 text-slate-300">
          <p className="text-emerald-400 font-medium">✓ Environment loaded: Anirudh Rishi v2026.1</p>
          <p className="text-slate-400">
            Role: <span className="text-cyan-300 font-semibold">Full-Stack Developer & SDE Candidate</span>
          </p>
          <p className="text-slate-400">
            Institution: <span className="text-white">Haldia Institute of Technology (CSE 2025–2029)</span>
          </p>
          <p className="text-slate-400">
            Status: <span className="text-emerald-400 font-semibold">● Open for Summer / Fall Internships</span>
          </p>
          <p className="text-blue-400 text-xs mt-1.5">
            Type <span className="text-white bg-slate-800 px-1 py-0.5 rounded font-mono">help</span> or click command shortcuts below:
          </p>
        </div>
      ),
    },
  ];

  const [history, setHistory] = useState<CommandHistory[]>(initialHistory);

  const handleCommand = (cmdStr: string) => {
    const trimmed = cmdStr.trim().toLowerCase();
    let response: React.ReactNode = null;

    switch (trimmed) {
      case "help":
        response = (
          <div className="text-xs space-y-1 text-slate-300 py-1">
            <p className="text-cyan-400 font-semibold font-mono">Available Commands:</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">whoami</span> Candidate intro & focus</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">skills</span> Core engineering toolkit</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">projects</span> Real-world full-stack systems</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">metrics</span> Key optimization benchmarks</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">resume</span> Launch ATS engineering resume</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">contact</span> Reach out directly</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">sudo hire</span> Priority interview invitation</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">clear</span> Clear command buffer</p>
          </div>
        );
        break;

      case "whoami":
        response = (
          <div className="text-xs space-y-1.5 text-slate-300">
            <p className="font-bold text-white text-sm">Anirudh Rishi</p>
            <p className="text-slate-400 leading-relaxed">
              Computer Science undergraduate at Haldia Institute of Technology. Experienced in React, Next.js, TypeScript, Python, and MongoDB. Passionate about constraint optimization, clean software architectures, and shipping production-grade applications.
            </p>
            <p className="text-cyan-400 text-xs">📍 Haldia, West Bengal, India</p>
          </div>
        );
        break;

      case "skills":
        response = (
          <div className="text-xs space-y-2 text-slate-300">
            <div>
              <span className="text-purple-400 font-medium">Languages:</span> C, Python, JavaScript, TypeScript
            </div>
            <div>
              <span className="text-blue-400 font-medium">Frontend:</span> React.js, Next.js (App Router), Tailwind CSS
            </div>
            <div>
              <span className="text-emerald-400 font-medium">Backend:</span> Python Flask, Next.js API Routes, RESTful APIs
            </div>
            <div>
              <span className="text-amber-400 font-medium">Databases:</span> MongoDB Atlas, Mongoose, SQLite
            </div>
            <div>
              <span className="text-cyan-400 font-medium">Optimization & Tools:</span> Google OR-Tools (CP-SAT), Git, Vercel, Capacitor
            </div>
          </div>
        );
        break;

      case "projects":
        response = (
          <div className="text-xs space-y-2 text-slate-300">
            <div className="border-l-2 border-blue-500 pl-2">
              <p className="text-white font-medium">1. CampusOS AI (VetoGrid)</p>
              <p className="text-slate-400 text-[11px]">Next.js, Python, OR-Tools CP-SAT | IIT Bhubaneswar Final Round</p>
            </div>
            <div className="border-l-2 border-emerald-500 pl-2">
              <p className="text-white font-medium">2. Kisan Portal — Mandi Marg</p>
              <p className="text-slate-400 text-[11px]">Next.js, MongoDB Atlas, 23 Locales | SIH College Round Qualifier</p>
            </div>
            <div className="border-l-2 border-amber-500 pl-2">
              <p className="text-white font-medium">3. AGRILENS — Quality Assessment</p>
              <p className="text-slate-400 text-[11px]">Next.js 16, React 19, MongoDB | SIH College Round Qualifier</p>
            </div>
            <div className="border-l-2 border-purple-500 pl-2">
              <p className="text-white font-medium">4. Sudoku Master (PWA & Android)</p>
              <p className="text-slate-400 text-[11px]">React, TypeScript, Vite, Capacitor | 200 Levels & APK</p>
            </div>
          </div>
        );
        break;

      case "metrics":
        response = (
          <div className="grid grid-cols-2 gap-2 text-xs py-1">
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
              <div className="text-emerald-400 font-bold text-sm">0 Hard Violations</div>
              <div className="text-slate-400 text-[11px]">CampusOS Timetable Engine</div>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
              <div className="text-blue-400 font-bold text-sm">23 Indian Locales</div>
              <div className="text-slate-400 text-[11px]">Mandi Marg Procurement</div>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
              <div className="text-amber-400 font-bold text-sm">2x SIH Qualifier</div>
              <div className="text-slate-400 text-[11px]">College Selection Round</div>
            </div>
            <div className="bg-slate-900/90 p-2.5 rounded-lg border border-slate-800">
              <div className="text-purple-400 font-bold text-sm">200 Levels</div>
              <div className="text-slate-400 text-[11px]">Sudoku Cross-Platform Game</div>
            </div>
          </div>
        );
        break;

      case "resume":
        if (onOpenResume) onOpenResume();
        response = (
          <div className="text-xs text-emerald-400">
            ✓ Opened Anirudh Rishi&apos;s Engineering Resume modal.
          </div>
        );
        break;

      case "contact":
        if (onOpenContact) onOpenContact();
        response = (
          <div className="text-xs space-y-1 text-slate-300">
            <p>📧 Email: <span className="text-white">jhaanirudh982@gmail.com</span></p>
            <p>📞 Phone: <span className="text-white">+91 7856060773</span></p>
            <p>💼 LinkedIn: <span className="text-cyan-400">linkedin.com/in/anirudh-rishi</span></p>
            <p>🐙 GitHub: <span className="text-cyan-400">github.com/AnirudhJha982</span></p>
          </div>
        );
        break;

      case "sudo hire":
      case "hire":
        response = (
          <div className="text-xs space-y-1 text-emerald-400">
            <p className="font-bold text-sm">🎉 Direct Recruiter Channel Activated!</p>
            <p className="text-slate-300 text-xs">
              Anirudh is actively seeking Software Development and Web Development Internships.
            </p>
            <p className="text-cyan-400 text-xs">
              Reach out: <a href="mailto:jhaanirudh982@gmail.com" className="underline">jhaanirudh982@gmail.com</a>
            </p>
          </div>
        );
        if (onOpenContact) onOpenContact();
        break;

      case "clear":
        setHistory([]);
        return;

      case "":
        response = null;
        break;

      default:
        response = (
          <p className="text-xs text-red-400">
            zsh: command not found: {cmdStr}. Type <span className="text-cyan-300 underline cursor-pointer" onClick={() => handleCommand("help")}>help</span> to view commands.
          </p>
        );
        break;
    }

    if (cmdStr.trim() !== "") {
      setHistory((prev) => [...prev, { command: cmdStr, output: response }]);
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    handleCommand(input);
    setInput("");
  };

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const copyTerminalContent = () => {
    const text = history.map((h) => `$ ${h.command}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const quickCommands = ["help", "whoami", "skills", "projects", "metrics", "sudo hire"];

  return (
    <div className="w-full max-w-xl rounded-2xl overflow-hidden border border-slate-800 bg-[#090d18]/95 backdrop-blur-2xl shadow-2xl shadow-blue-950/40 transition-all">
      {/* Titlebar with macOS Controls & Multi-Tab Switcher */}
      <div className="flex flex-wrap items-center justify-between px-4 py-2.5 bg-[#0c1222] border-b border-slate-800/80 gap-2">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 hover:opacity-100 transition-opacity" />

          {/* Tab Buttons */}
          <div className="flex items-center gap-1 ml-3 bg-slate-900/80 rounded-lg p-0.5 border border-slate-800/80">
            <button
              onClick={() => setActiveTab("terminal")}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-all cursor-pointer ${
                activeTab === "terminal"
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              terminal.sh
            </button>
            <button
              onClick={() => setActiveTab("stack")}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-all cursor-pointer ${
                activeTab === "stack"
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              stack.config
            </button>
            <button
              onClick={() => setActiveTab("metrics")}
              className={`px-2.5 py-1 text-[11px] font-mono rounded-md transition-all cursor-pointer ${
                activeTab === "metrics"
                  ? "bg-blue-600 text-white font-semibold shadow-sm"
                  : "text-slate-400 hover:text-slate-200"
              }`}
            >
              audit.log
            </button>
          </div>
        </div>

        {/* Tab Right Controls */}
        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-slate-800/80 text-[10px] text-emerald-400 border border-slate-700/60">
            ● node v24
          </span>
          {activeTab === "terminal" && (
            <>
              <button
                onClick={() => setHistory(initialHistory)}
                className="p-1 hover:text-slate-300 transition-colors cursor-pointer"
                title="Reset Terminal"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={copyTerminalContent}
                className="p-1 hover:text-slate-300 transition-colors cursor-pointer"
                title="Copy Terminal Text"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </>
          )}
        </div>
      </div>

      {/* Tab 1: Interactive Terminal */}
      {activeTab === "terminal" && (
        <>
          <div className="p-4 sm:p-5 font-mono text-xs sm:text-sm h-72 sm:h-80 overflow-y-auto space-y-3">
            {history.map((item, idx) => (
              <div key={idx} className="space-y-1">
                <div className="flex items-center gap-2 text-slate-400">
                  <span className="text-emerald-400 font-semibold">anirudh@dev:~$</span>
                  <span className="text-cyan-300 font-medium">{item.command}</span>
                </div>
                {item.output && <div className="pl-4 border-l border-slate-800">{item.output}</div>}
              </div>
            ))}
            <div ref={terminalEndRef} />
          </div>

          {/* Quick Clickable Commands */}
          <div className="px-4 py-2 bg-[#060a14] border-t border-slate-800/80 flex items-center gap-1.5 overflow-x-auto text-[11px] font-mono scrollbar-none">
            <span className="text-slate-500 text-[10px] uppercase tracking-wider flex-shrink-0">Run:</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                onClick={() => handleCommand(cmd)}
                className="px-2 py-0.5 rounded bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex-shrink-0 border border-slate-700/60 cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>

          {/* Interactive Input Form */}
          <form
            onSubmit={onSubmit}
            className="flex items-center px-4 py-3 bg-[#080d1a] border-t border-slate-800/80"
          >
            <span className="text-emerald-400 font-mono text-xs sm:text-sm mr-2 font-semibold">
              anirudh@dev:~$
            </span>
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="type 'help' or command..."
              className="flex-1 bg-transparent text-white font-mono text-xs sm:text-sm focus:outline-none placeholder:text-slate-600"
            />
          </form>
        </>
      )}

      {/* Tab 2: Live Architecture & Stack Config */}
      {activeTab === "stack" && (
        <div className="p-4 sm:p-5 font-mono text-xs h-80 overflow-y-auto space-y-3">
          <div className="text-slate-400 text-[11px] pb-2 border-b border-slate-800">
            // Full-Stack Production Environment Configuration
          </div>
          <div className="space-y-2">
            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-blue-400 font-semibold">Frontend Core:</span>{" "}
                <span className="text-white">Next.js 16 (App Router) + React 19</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20">
                Turbopack Ready
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-emerald-400 font-semibold">Backend Engine:</span>{" "}
                <span className="text-white">Python 3.12 / Flask & Next.js REST</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                100% Async
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-violet-400 font-semibold">Optimization Solvers:</span>{" "}
                <span className="text-white">Google OR-Tools CP-SAT</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-violet-500/10 text-violet-400 border border-violet-500/20">
                Zero Violations
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-amber-400 font-semibold">Persistence:</span>{" "}
                <span className="text-white">MongoDB Atlas & SQLite</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                Atomic Writes
              </span>
            </div>

            <div className="p-2.5 rounded-lg bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-cyan-400 font-semibold">Mobile Hybrid:</span>{" "}
                <span className="text-white">Capacitor Android & PWA</span>
              </div>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                Cross-Platform
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Candidate Verification Audit Log */}
      {activeTab === "metrics" && (
        <div className="p-4 sm:p-5 font-mono text-xs h-80 overflow-y-auto space-y-3">
          <div className="text-slate-400 text-[11px] pb-2 border-b border-slate-800 flex items-center justify-between">
            <span>// Authentic Verification Metrics</span>
            <span className="text-emerald-400">● 100% Verified</span>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-emerald-400 font-bold text-base">0 Violations</div>
              <div className="text-slate-300 font-medium text-[11px]">CampusOS Constraint Engine</div>
              <div className="text-[10px] text-slate-500">IIT Bhubaneswar Finals (VetoGrid)</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-blue-400 font-bold text-base">23 Locales</div>
              <div className="text-slate-300 font-medium text-[11px]">Kisan Portal Mandi Marg</div>
              <div className="text-[10px] text-slate-500">Multilingual Grain Marketplace</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-violet-400 font-bold text-base">2x SIH Qualifier</div>
              <div className="text-slate-300 font-medium text-[11px]">Smart India Hackathon</div>
              <div className="text-[10px] text-slate-500">Internal College Selection</div>
            </div>

            <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-800 space-y-1">
              <div className="text-amber-400 font-bold text-base">200 Levels</div>
              <div className="text-slate-300 font-medium text-[11px]">Sudoku Master PWA</div>
              <div className="text-[10px] text-slate-500">Offline PWA + Android APK</div>
            </div>
          </div>

          <div className="p-3 rounded-xl bg-blue-950/20 border border-blue-900/40 text-[11px] text-slate-300 leading-relaxed">
            <span className="text-blue-400 font-semibold">Engineering Philosophy: </span>
            Solving real constraints first with mathematically rigorous algorithms, then packaging with clean, intuitive, high-performance web interfaces.
          </div>
        </div>
      )}
    </div>
  );
}
