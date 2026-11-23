import React from "react";
import { experienceTimeline } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Calendar, CheckCircle2 } from "lucide-react";
import { ExperienceItemData } from "@/lib/db";

interface ExperienceProps {
  experienceList?: ExperienceItemData[];
  showTitle?: boolean;
}

export function Experience({ experienceList, showTitle = true }: ExperienceProps) {
  const getTypeBadge = (type: string) => {
    switch (type) {
      case "Technical Society":
        return <Badge variant="blue">Technical Society</Badge>;
      case "Hackathon Team":
        return <Badge variant="emerald">Hackathon Contributor</Badge>;
      case "Volunteer Initiative":
        return <Badge variant="violet">Volunteer & Social Impact</Badge>;
      default:
        return <Badge variant="default">{type}</Badge>;
    }
  };

  const list = experienceList?.length ? experienceList : experienceTimeline;

  return (
    <section id="experience" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <SectionHeader
            badge="Leadership & Collaboration"
            title="Experience & Extracurricular Activities"
            subtitle="Authentic roles and hands-on contributions across collegiate technical societies, open-source hackathons, and community mentorship initiatives."
          />
        )}

        <div className="max-w-4xl mx-auto space-y-8">
          {list.map((item, index) => (
            <div
              key={index}
              className="relative rounded-2xl bg-[#090d16] border border-slate-800/90 p-6 sm:p-8 hover:border-slate-700 transition-all duration-300 hover:shadow-xl hover:shadow-blue-950/20"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-800/80 mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    {getTypeBadge(item.type)}
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                    {item.role}
                  </h3>
                  <div className="text-sm font-semibold text-blue-400 mt-0.5">
                    {item.organization}
                  </div>
                </div>

                <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5 text-slate-500" />
                  <span>{item.period}</span>
                </div>
              </div>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6 font-normal">
                {item.description}
              </p>

              {/* Key Contributions List */}
              <div className="space-y-2.5 mb-6">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                  Key Responsibilities & Deliverables:
                </h4>
                {item.highlights.map((point, pIdx) => (
                  <div key={pIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-300">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              {/* Skills applied */}
              <div className="pt-4 border-t border-slate-800/60 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-500 font-mono mr-1">Skills:</span>
                {item.skills.map((skill) => (
                  <span
                    key={skill}
                    className="px-2.5 py-0.5 rounded-md text-xs font-medium bg-slate-800/70 text-slate-300 border border-slate-700/60"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
