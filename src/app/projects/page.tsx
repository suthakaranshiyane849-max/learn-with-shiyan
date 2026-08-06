"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useApp } from "@/lib/store";
import { Search, ExternalLink, Star, FolderGit2, Filter } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export default function ProjectsPage() {
  const { projects } = useApp();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("All");

  const difficulties = ["All", "Beginner", "Intermediate", "Advanced"];

  const filteredProjects = projects.filter((p) => {
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesDifficulty =
      selectedDifficulty === "All" || p.difficulty === selectedDifficulty;

    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <FolderGit2 className="w-3.5 h-3.5" />
          <span>PRODUCTION-READY PROJECTS</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          AI Developer Project Showcase
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Explore real-world open source projects, RAG applications, MCP desktop extensions, and multi-agent systems built by Shiyan and the community.
        </p>
      </div>

      {/* Search & Filter Controls */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 glass-panel p-4 rounded-2xl border border-purple-500/30">
        
        {/* Search Bar */}
        <div className="relative w-full md:w-96">
          <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search projects by tech (e.g., LangChain, RAG, MCP)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
          />
        </div>

        {/* Difficulty Filter */}
        <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto">
          <span className="text-xs text-gray-400 font-mono flex items-center gap-1 shrink-0">
            <Filter className="w-3.5 h-3.5" /> Difficulty:
          </span>
          {difficulties.map((diff) => (
            <button
              key={diff}
              onClick={() => setSelectedDifficulty(diff)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-all ${
                selectedDifficulty === diff
                  ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
                  : "bg-purple-950/40 text-gray-400 hover:text-white border border-purple-500/20"
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="rounded-3xl glass-panel-interactive border border-purple-500/30 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              <div className="relative h-56 w-full bg-[#0d0a1a] overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a1a] via-[#0d0a1a]/30 to-transparent" />
                
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/40 backdrop-blur-md">
                    {project.difficulty}
                  </span>
                </div>

                <div className="absolute top-3 right-3 flex items-center gap-1 px-3 py-1 rounded-full bg-black/60 text-amber-400 text-xs font-mono backdrop-blur-md border border-amber-500/30">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{project.starsCount}</span>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <h2 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                  {project.title}
                </h2>
                
                <p className="text-gray-300 text-xs leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2.5 py-0.5 rounded bg-purple-900/30 text-purple-300 border border-purple-500/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-purple-950/60 border border-purple-500/40 hover:bg-purple-900/60 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>GitHub Repository</span>
              </a>
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2.5 rounded-xl btn-cyber-primary text-xs font-semibold flex items-center justify-center gap-2"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Live Demo</span>
              </a>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
