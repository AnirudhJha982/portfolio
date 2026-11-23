"use client";

import React, { useState } from "react";
import { technicalSkills } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { TechIcon } from "./TechIcon";
import { Layers, Terminal, Database, Code, Wrench, BookOpen, Check } from "lucide-react";
import { SkillCategoryData } from "@/lib/db";

interface SkillsProps {
  skillsData?: SkillCategoryData[];
}

export function Skills({ skillsData }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");

  const categoryIcons: Record<string, React.ReactNode> = {
    "Programming Languages": <Terminal className="w-4 h-4 text-blue-400" />,
    "Frontend Development": <Code className="w-4 h-4 text-cyan-400" />,
    "Backend Development": <Layers className="w-4 h-4 text-violet-400" />,
    "Databases & ORMs": <Database className="w-4 h-4 text-emerald-400" />,
    "Tools & Technologies": <Wrench className="w-4 h-4 text-amber-400" />,
    "Core Computer Science": <BookOpen className="w-4 h-4 text-fuchsia-400" />,
  };

  const defaultCategories: SkillCategoryData[] = technicalSkills.map((c, i) => ({
    id: `cat-${i}`,
    title: c.title,
    description: c.description,
    order: i,
    skills: c.skills.map((s) => ({ name: s.name, icon: s.icon, visible: true })),
  }));

  const categoriesList = skillsData?.length ? skillsData : defaultCategories;

  const categories = ["All", ...categoriesList.map((c) => c.title)];

  const displayedCategories =
    activeCategory === "All"
      ? categoriesList
      : categoriesList.filter((c) => c.title === activeCategory);

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Competencies"
          title="Skills & Technologies"
          subtitle="Solid foundations in software engineering, modern web architectures, and constraint satisfaction solvers. Authentic competencies without artificial percentages."
        />

        {/* Category Filter Pills */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                activeCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {displayedCategories.map((category) => (
            <div
              key={category.id || category.title}
              className="rounded-2xl bg-[#090d16] border border-slate-800/90 p-6 flex flex-col justify-between hover:border-slate-700/90 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300"
            >
              <div>
                <div className="flex items-center gap-2.5 pb-4 border-b border-slate-800/80 mb-5">
                  <div className="p-2 rounded-lg bg-slate-800/60 border border-slate-700/60">
                    {categoryIcons[category.title] || <Terminal className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Badges with Icons */}
                <div className="flex flex-wrap gap-2.5">
                  {category.skills
                    .filter((s) => s.visible !== false)
                    .map((skill) => (
                      <div
                        key={skill.name}
                        className="group flex items-center gap-2 px-3 py-2 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-850 transition-all cursor-default"
                      >
                        <TechIcon name={skill.icon || skill.name} className="w-4 h-4 flex-shrink-0" />
                        <span className="text-xs font-medium text-slate-300 group-hover:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="mt-6 pt-3 border-t border-slate-800/50 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Verified in projects</span>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
