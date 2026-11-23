import React from "react";
import { educationList } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { GraduationCap, MapPin, Calendar, CheckCircle2 } from "lucide-react";

export function Education() {
  return (
    <section id="education" className="py-20 lg:py-24 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Academic Background"
          title="Education"
          subtitle="Rigorous engineering curriculum combining foundational theory with real-world software implementation."
        />

        <div className="max-w-4xl mx-auto space-y-6">
          {educationList.map((edu, idx) => (
            <div
              key={idx}
              className="rounded-2xl bg-[#090d16] border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700 transition-all duration-300"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800 mb-5">
                <div className="flex items-start sm:items-center gap-3">
                  <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400 flex-shrink-0">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                      {edu.institution}
                    </h3>
                    <div className="text-sm font-semibold text-blue-400">
                      {edu.degree}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:items-end gap-1 text-xs text-slate-400 font-mono">
                  <div className="flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.duration}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{edu.location}</span>
                  </div>
                </div>
              </div>

              {edu.status && (
                <div className="mb-4 inline-flex items-center gap-2 px-3 py-1 rounded-md bg-slate-800/80 text-xs font-mono text-cyan-300 border border-slate-700">
                  <span>Status:</span>
                  <span className="text-white font-semibold">{edu.status}</span>
                </div>
              )}

              <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                {edu.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0 mt-0.5" />
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

