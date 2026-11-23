import React from "react";
import { achievements } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { Badge } from "../ui/Badge";
import { Trophy, ExternalLink, ShieldCheck } from "lucide-react";
import { AchievementItemData } from "@/lib/db";

interface AchievementsProps {
  achievementsList?: AchievementItemData[];
  showTitle?: boolean;
}

export function Achievements({ achievementsList, showTitle = true }: AchievementsProps) {
  const list = achievementsList?.length ? achievementsList : achievements;

  return (
    <section id="achievements" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <SectionHeader
            badge="Verified Milestones"
            title="Honors & Achievements"
            subtitle="Documented outcomes from competitive hackathons, university tournament finals, and cloud skill programs."
          />
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-5xl mx-auto">
          {list.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl bg-[#090d16] border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-700 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:scale-105 transition-transform">
                      <Trophy className="w-5 h-5" />
                    </div>
                    <Badge variant="amber">{item.badgeText}</Badge>
                  </div>

                  <span className="text-xs font-mono text-slate-400 bg-slate-900 px-2.5 py-1 rounded border border-slate-800">
                    {item.year}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-amber-300 transition-colors mb-1.5">
                  {item.title}
                </h3>

                <div className="text-xs font-medium text-slate-400 mb-3.5">
                  {item.organization}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-normal">
                  {item.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800/70 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Verified Qualification</span>
                </div>

                {item.link && (
                  <a
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>View System</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
