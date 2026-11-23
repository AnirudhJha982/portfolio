"use client";

import React, { useState, useMemo } from "react";
import { technicalSkills } from "@/data/portfolioData";
import { SectionHeader } from "../ui/SectionHeader";
import { TechIcon } from "./TechIcon";
import {
  Layers,
  Terminal,
  Database,
  Code,
  Wrench,
  BookOpen,
  Check,
  Search,
  Sparkles,
} from "lucide-react";
import { SkillCategoryData } from "@/lib/db";

interface SkillsProps {
  skillsData?: SkillCategoryData[];
}

export function Skills({ skillsData }: SkillsProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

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

  const filteredCategories = useMemo(() => {
    let result = activeCategory === "All"
      ? categoriesList
      : categoriesList.filter((c) => c.title === activeCategory);

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      result = result
        .map((cat) => ({
          ...cat,
          skills: cat.skills.filter((s) => s.name.toLowerCase().includes(q)),
        }))
        .filter((cat) => cat.skills.length > 0);
    }

    return result;
  }, [activeCategory, searchQuery, categoriesList]);

  return (
    <section id="skills" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          badge="Technical Competencies"
          title="Skills & Technologies"
          subtitle="Solid foundations in software engineering, modern web architectures, and constraint satisfaction solvers. Authentic competencies without artificial percentages."
        />

        {/* Filter Controls Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 max-w-5xl mx-auto">
          {/* Category Filter Pills */}
          <div className="flex items-center justify-center flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                  activeCategory === cat
                    ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                    : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search technologies..."
              className="w-full bg-slate-900/90 border border-slate-800 rounded-full pl-8 pr-4 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500/60 font-mono transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white font-mono"
              >
                ×
              </button>
            )}
          </div>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredCategories.map((category) => (
            <div
              key={category.id || category.title}
              className="rounded-2xl bg-[#080c16] border border-slate-800/90 p-6 sm:p-7 flex flex-col justify-between hover:border-slate-700/90 hover:shadow-xl hover:shadow-blue-950/20 transition-all duration-300 group"
            >
              <div>
                <div className="flex items-center gap-3 pb-4 border-b border-slate-800/80 mb-5">
                  <div className="p-2.5 rounded-xl bg-slate-800/70 border border-slate-700/60 group-hover:scale-105 transition-transform">
                    {categoryIcons[category.title] || <Terminal className="w-4 h-4 text-blue-400" />}
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-white tracking-tight group-hover:text-blue-400 transition-colors">
                      {category.title}
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5 line-clamp-1">
                      {category.description}
                    </p>
                  </div>
                </div>

                {/* Skill Badges with Icons */}
                <div className="flex flex-wrap gap-2">
                  {category.skills
                    .filter((s) => s.visible !== false)
                    .map((skill) => (
                      <div
                        key={skill.name}
                        className="group/badge flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-800 hover:border-blue-500/40 hover:bg-slate-800/60 transition-all cursor-default shadow-sm"
                      >
                        <TechIcon name={skill.icon || skill.name} className="w-3.5 h-3.5 flex-shrink-0" />
                        <span className="text-xs font-medium text-slate-300 group-hover/badge:text-white transition-colors">
                          {skill.name}
                        </span>
                      </div>
                    ))}
                </div>
              </div>

              <div className="mt-6 pt-3.5 border-t border-slate-800/60 flex items-center justify-between text-[11px] font-mono text-slate-500">
                <span>Verified in production projects</span>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
              </div>
            </div>
          ))}

          {filteredCategories.length === 0 && (
            <div className="col-span-full text-center py-12 text-slate-400 text-sm font-mono">
              No skills found matching &ldquo;{searchQuery}&rdquo;. Try another search term.
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
