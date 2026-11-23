"use client";

import React, { useState } from "react";
import { featuredProjects, Project } from "@/data/projectsData";
import { SectionHeader } from "../ui/SectionHeader";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailModal } from "./ProjectDetailModal";

interface ProjectsProps {
  projectsList?: (Project & { slug?: string; status?: string })[];
  showTitle?: boolean;
}

export function Projects({ projectsList, showTitle = true }: ProjectsProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories = [
    "All",
    "Optimization & AI",
    "Full-Stack",
    "Mobile & Web",
    "Systems & API",
  ];

  const sourceProjects = projectsList?.length
    ? (projectsList.filter((p) => p.status !== "draft" && p.status !== "archived") as Project[])
    : featuredProjects;

  const filteredProjects =
    selectedCategory === "All"
      ? sourceProjects
      : sourceProjects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {showTitle && (
          <SectionHeader
            badge="Engineering Showcase"
            title="Featured Projects"
            subtitle="Real-world software products built with modern frameworks, complex constraint optimization engines, and multilingual architectures."
          />
        )}

        {/* Category Filters */}
        <div className="flex items-center justify-center flex-wrap gap-2 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-600/30 scale-105"
                  : "bg-slate-900/80 text-slate-400 hover:text-white hover:bg-slate-800 border border-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpenDetails={(p) => setSelectedProject(p)}
            />
          ))}
        </div>
      </div>

      {/* Interactive Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        isOpen={!!selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
