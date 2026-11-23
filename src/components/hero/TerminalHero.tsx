"use client";

import React, { useState, useRef, useEffect } from "react";
import { Terminal as TerminalIcon, Play, RotateCcw, Copy, Check } from "lucide-react";

interface CommandHistory {
  command: string;
  output: React.ReactNode;
}

export function TerminalHero({ onOpenResume, onOpenContact }: { onOpenResume?: () => void; onOpenContact?: () => void }) {
  const [input, setInput] = useState("");
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalEndRef = useRef<HTMLDivElement>(null);

  const initialHistory: CommandHistory[] = [
    {
      command: "init-profile --quick",
      output: (
        <div className="space-y-1 text-slate-300">
          <p className="text-emerald-400 font-medium">✓ System initialized: Anirudh Rishi v2026.1</p>
          <p className="text-slate-400">
            Role: <span className="text-cyan-300 font-semibold">Full-Stack Developer & SDE Intern Candidate</span>
          </p>
          <p className="text-slate-400">
            Education: <span className="text-white">B.Tech CSE @ Haldia Institute of Technology (2025-2029)</span>
          </p>
          <p className="text-slate-400">
            Status: <span className="text-emerald-400 font-semibold">● Open for Summer / Fall Internships</span>
          </p>
          <p className="text-blue-400 text-xs mt-1">
            Type <span className="text-white bg-slate-800 px-1 py-0.5 rounded">help</span> or click quick commands below to explore.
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
          <div className="text-xs sm:text-sm space-y-1 text-slate-300">
            <p className="text-cyan-400 font-semibold">Available Commands:</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">whoami</span> About Anirudh and current focus</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">skills</span> List core technical skills</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">projects</span> Display major hackathon & web projects</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">metrics</span> Key engineering benchmarks & results</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">resume</span> View full ATS engineering resume</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">contact</span> Contact details and links</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">sudo hire</span> Fast-track SDE interview invite</p>
            <p><span className="text-blue-400 font-mono w-24 inline-block">clear</span> Clear terminal buffer</p>
          </div>
        );
        break;

      case "whoami":
        response = (
          <div className="text-xs sm:text-sm space-y-1.5 text-slate-300">
            <p className="font-semibold text-white">Anirudh Rishi</p>
            <p className="text-slate-400 leading-relaxed">
              Full-Stack Developer & Computer Science undergraduate at Haldia Institute of Technology. Experienced in React, Next.js, TypeScript, Python, and MongoDB. Passionate about constraint optimization, scalable backends, and practical engineering solutions.
            </p>
            <p className="text-cyan-400 text-xs">📍 Haldia, West Bengal, India</p>
          </div>
        );
        break;

      case "skills":
        response = (
          <div className="text-xs sm:text-sm space-y-2 text-slate-300">
            <div>
              <span className="text-purple-400 font-medium">Languages:</span> C, Python, JavaScript, TypeScript
            </div>
            <div>
              <span className="text-blue-400 font-medium">Frontend:</span> React.js, Next.js (App Router), HTML5, CSS3, Vite, Tailwind CSS
            </div>
            <div>
              <span className="text-emerald-400 font-medium">Backend:</span> Flask, Next.js API Routes, RESTful APIs
            </div>
            <div>
              <span className="text-amber-400 font-medium">Databases:</span> MongoDB Atlas, Mongoose, SQLAlchemy, SQLite
            </div>
            <div>
              <span className="text-cyan-400 font-medium">Tools & Optimization:</span> Google OR-Tools (CP-SAT), Git, GitHub, Vercel, Capacitor
            </div>
          </div>
        );
        break;

      case "projects":
        response = (
          <div className="text-xs sm:text-sm space-y-2 text-slate-300">
            <div className="border-l-2 border-blue-500 pl-2">
              <p className="text-white font-medium">1. CampusOS AI (VetoGrid)</p>
              <p className="text-slate-400 text-xs">Next.js, Python, OR-Tools CP-SAT | IIT Bhubaneswar Final Round</p>
            </div>
            <div className="border-l-2 border-emerald-500 pl-2">
              <p className="text-white font-medium">2. Kisan Portal — Mandi Marg</p>
              <p className="text-slate-400 text-xs">Next.js, MongoDB Atlas, 23 Locales | SIH College Round Qualifier</p>
            </div>
            <div className="border-l-2 border-amber-500 pl-2">
              <p className="text-white font-medium">3. AGRILENS — Onion Quality Assessment</p>
              <p className="text-slate-400 text-xs">Next.js 16, React 19, MongoDB | SIH College Round Qualifier</p>
            </div>
            <div className="border-l-2 border-purple-500 pl-2">
              <p className="text-white font-medium">4. Sudoku Master (PWA & Capacitor)</p>
              <p className="text-slate-400 text-xs">React, TypeScript, Vite, PWA | 200-Level Campaign & Android APK</p>
            </div>
            <div className="border-l-2 border-cyan-500 pl-2">
              <p className="text-white font-medium">5. Railway Information System</p>
              <p className="text-slate-400 text-xs">Python Flask, IRCTC RapidAPI | Live on Render</p>
            </div>
          </div>
        );
        break;

      case "metrics":
        response = (
          <div className="grid grid-cols-2 gap-2 text-xs py-1">
            <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
              <div className="text-emerald-400 font-bold text-sm">0 Hard Violations</div>
              <div className="text-slate-400 text-[11px]">CampusOS Timetable Engine</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
              <div className="text-blue-400 font-bold text-sm">23 Indian Locales</div>
              <div className="text-slate-400 text-[11px]">Mandi Marg Procurement</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
              <div className="text-amber-400 font-bold text-sm">2x SIH Qualifier</div>
              <div className="text-slate-400 text-[11px]">College Selection Round</div>
            </div>
            <div className="bg-slate-900/80 p-2 rounded border border-slate-800">
              <div className="text-purple-400 font-bold text-sm">200 Levels</div>
              <div className="text-slate-400 text-[11px]">Sudoku Cross-Platform Game</div>
            </div>
          </div>
        );
        break;

      case "resume":
        if (onOpenResume) onOpenResume();
        response = (
          <div className="text-xs sm:text-sm text-emerald-400">
            ✓ Opened Anirudh Rishi&apos;s Engineering Resume modal.
          </div>
        );
        break;

      case "contact":
        if (onOpenContact) onOpenContact();
        response = (
          <div className="text-xs sm:text-sm space-y-1 text-slate-300">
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
          <div className="text-xs sm:text-sm space-y-1 text-emerald-400">
            <p className="font-bold text-base">🎉 High-Priority Candidate Match Detected!</p>
            <p className="text-slate-300">
              Anirudh is actively seeking Software Development and Web Development Internships.
            </p>
            <p className="text-cyan-400">
              Reach out directly: <a href="mailto:jhaanirudh982@gmail.com" className="underline">jhaanirudh982@gmail.com</a>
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
          <p className="text-xs sm:text-sm text-red-400">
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
    const text = history.map(h => `$ ${h.command}`).join("\n");
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-xl rounded-xl overflow-hidden border border-slate-800 bg-[#090d16]/90 backdrop-blur-xl shadow-2xl shadow-blue-950/30">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0d1322] border-b border-slate-800/80">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/80 hover:opacity-100 transition-opacity" />
          <div className="w-3 h-3 rounded-full bg-green-500/80 hover:opacity-100 transition-opacity" />
          <span className="ml-2 text-xs font-mono text-slate-400 hidden sm:inline">
            anirudh@portfolio: ~/workspace
          </span>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono text-slate-500">
          <span className="hidden sm:inline px-1.5 py-0.5 rounded bg-slate-800/80 text-[11px] text-emerald-400">
            ● node v24
          </span>
          <button
            onClick={() => setHistory(initialHistory)}
            className="p-1 hover:text-slate-300 transition-colors"
            title="Reset Terminal"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={copyTerminalContent}
            className="p-1 hover:text-slate-300 transition-colors"
            title="Copy Output"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Terminal Content Body */}
      <div 
        className="p-4 sm:p-5 font-mono text-xs sm:text-sm min-h-[300px] max-h-[380px] overflow-y-auto space-y-3.5"
        onClick={() => inputRef.current?.focus()}
      >
        {history.map((item, idx) => (
          <div key={idx} className="space-y-1.5">
            <div className="flex items-center gap-2 text-slate-400">
              <span className="text-emerald-400 font-bold">anirudh@portfolio</span>
              <span className="text-slate-600">:</span>
              <span className="text-blue-400">~</span>
              <span className="text-slate-500">$</span>
              <span className="text-slate-200 font-medium">{item.command}</span>
            </div>
            {item.output && <div className="pl-2 pt-0.5">{item.output}</div>}
          </div>
        ))}

        {/* Current Command Prompt */}
        <form onSubmit={onSubmit} className="flex items-center gap-2 text-slate-400">
          <span className="text-emerald-400 font-bold">anirudh@portfolio</span>
          <span className="text-slate-600">:</span>
          <span className="text-blue-400">~</span>
          <span className="text-slate-500">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 bg-transparent text-white outline-none font-mono text-xs sm:text-sm caret-cyan-400"
            placeholder="Type 'help' or command..."
            aria-label="Terminal command input"
          />
        </form>
        <div ref={terminalEndRef} />
      </div>

      {/* Quick Action Chips */}
      <div className="px-4 py-2.5 bg-[#0a0f1b] border-t border-slate-800/60 flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] text-slate-500 font-mono mr-1">Quick run:</span>
        {["help", "skills", "projects", "metrics", "sudo hire", "clear"].map((cmd) => (
          <button
            key={cmd}
            type="button"
            onClick={() => handleCommand(cmd)}
            className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800/80 hover:bg-blue-600/30 text-slate-300 hover:text-white border border-slate-700/60 hover:border-blue-500/50 transition-all cursor-pointer"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}

