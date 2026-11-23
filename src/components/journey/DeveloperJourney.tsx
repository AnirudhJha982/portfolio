import React from "react";
import { engineeringJourney } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import {
  Terminal,
  Layout,
  Code2,
  Database,
  Trophy,
  Cpu,
  Rocket,
  CheckCircle2,
} from "lucide-react";

export function DeveloperJourney() {
  const getStageIcon = (stage: number) => {
    switch (stage) {
      case 1:
        return <Terminal className="w-5 h-5 text-blue-400" />;
      case 2:
        return <Layout className="w-5 h-5 text-cyan-400" />;
      case 3:
        return <Code2 className="w-5 h-5 text-indigo-400" />;
      case 4:
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 5:
        return <Trophy className="w-5 h-5 text-amber-400" />;
      case 6:
        return <Cpu className="w-5 h-5 text-violet-400" />;
      case 7:
        return <Rocket className="w-5 h-5 text-fuchsia-400" />;
      default:
        return <Code2 className="w-5 h-5 text-blue-400" />;
    }
  };

  return (
    <section id="journey" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Evolution of an Engineer"
          title="Engineering & Developer Journey"
          subtitle="From algorithmic foundations to multi-thousand line full-stack applications, constraint programming solvers, and production cloud architectures."
        />

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Timeline Guide Line */}
          <div className="hidden sm:block absolute left-8 top-4 bottom-4 w-0.5 bg-gradient-to-b from-blue-500 via-indigo-500 to-purple-500 opacity-30" />

          <div className="space-y-8 sm:space-y-10">
            {engineeringJourney.map((milestone) => (
              <div
                key={milestone.stage}
                className="relative flex flex-col sm:flex-row items-start gap-5 sm:gap-8 group"
              >
                {/* Stage Icon Marker */}
                <div className="sm:relative z-10 w-16 h-16 rounded-2xl bg-[#0b0f19] border border-slate-800 flex items-center justify-center flex-shrink-0 group-hover:scale-105 group-hover:border-blue-500/50 shadow-xl shadow-black/40 transition-all duration-300">
                  <div className="p-3 rounded-xl bg-slate-900/90 border border-slate-700/50">
                    {getStageIcon(milestone.stage)}
                  </div>
                </div>

                {/* Milestone Card */}
                <div className="flex-1 w-full rounded-2xl bg-[#090d16] border border-slate-800/90 p-6 sm:p-7 group-hover:border-slate-700 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-3 border-b border-slate-800/80 mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-mono font-bold text-cyan-400">
                          Phase 0{milestone.stage}
                        </span>
                        <span className="text-xs font-mono text-slate-500">·</span>
                        <span className="text-xs text-slate-400 font-mono">
                          {milestone.period}
                        </span>
                      </div>
                      <h3 className="text-lg sm:text-xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                        {milestone.title}
                      </h3>
                      <div className="text-xs font-medium text-slate-400">
                        {milestone.subtitle}
                      </div>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal mb-4">
                    {milestone.description}
                  </p>

                  {/* Key Learnings */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {milestone.keyLearnings.map((item, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-md text-[11px] font-mono bg-slate-900 text-slate-300 border border-slate-800"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

