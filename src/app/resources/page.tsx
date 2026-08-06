"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { ResourceCategory } from "@/lib/data";
import { 
  Bookmark, 
  ExternalLink, 
  BookOpen, 
  Video, 
  FileText, 
  Cpu, 
  Download,
  Search,
  Code,
  Calculator,
  Brain,
  Layers,
  Sparkles,
  MessageSquare,
  Bot,
  Plug,
  FolderGit2,
  GraduationCap
} from "lucide-react";

export default function ResourcesPage() {
  const { resources, bookmarks, toggleBookmark } = useApp();
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories: (ResourceCategory | "All")[] = [
    "All",
    "Python",
    "Mathematics",
    "Computer Science",
    "Machine Learning",
    "Deep Learning",
    "Generative AI",
    "Prompt Engineering",
    "AI Agents",
    "MCP",
    "Research Papers",
    "Projects",
    "Free Courses"
  ];

  const filteredResources = resources.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.authorOrSource.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.tag.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "Python": return Code;
      case "Mathematics": return Calculator;
      case "Computer Science": return Cpu;
      case "Machine Learning": return Brain;
      case "Deep Learning": return Layers;
      case "Generative AI": return Sparkles;
      case "Prompt Engineering": return MessageSquare;
      case "AI Agents": return Bot;
      case "MCP": return Plug;
      case "Research Papers": return FileText;
      case "Projects": return FolderGit2;
      case "Free Courses": return GraduationCap;
      default: return Bookmark;
    }
  };

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Bookmark className="w-3.5 h-3.5" />
          <span>CURATED RESOURCE VAULT</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          AI Developer Resource Vault
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Structured reference handbooks, research papers, PDF cheat sheets, free university courses, and developer starter repos organized across 12 core domains.
        </p>
      </div>

      {/* Controls: Search & Category Pills */}
      <div className="space-y-6">
        
        {/* Search */}
        <div className="relative max-w-lg mx-auto">
          <Search className="w-4 h-4 text-purple-400 absolute left-3.5 top-3.5" />
          <input
            type="text"
            placeholder="Search resources across 12 domains (e.g. PyTorch, Karpathy, Linear Algebra)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
          />
        </div>

        {/* 12 Category Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center flex-nowrap">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat);
            const isActive = activeCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold shrink-0 flex items-center gap-1.5 transition-all ${
                  isActive
                    ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.35)]"
                    : "glass-panel text-gray-400 hover:text-white hover:border-purple-500/40"
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? "text-white" : "text-purple-400"}`} />
                <span>{cat}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Resource Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((item) => {
          const isBookmarked = bookmarks.includes(item.id);
          const Icon = getCategoryIcon(item.category);
          return (
            <div
              key={item.id}
              className="p-6 rounded-3xl glass-panel-interactive border border-purple-500/30 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-purple-900/60 text-purple-300 border border-purple-500/20 flex items-center gap-1">
                    <Icon className="w-3 h-3 text-purple-400" />
                    {item.category}
                  </span>
                  
                  <button
                    onClick={() => toggleBookmark(item.id)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      isBookmarked
                        ? "text-amber-400 bg-amber-500/10"
                        : "text-gray-400 hover:text-white"
                    }`}
                    title="Bookmark resource"
                  >
                    <Bookmark className="w-4 h-4" />
                  </button>
                </div>

                <h2 className="text-base font-bold text-white mb-1">{item.title}</h2>
                <p className="text-purple-300 text-xs font-mono mb-3">By {item.authorOrSource}</p>
                <p className="text-gray-300 text-xs leading-relaxed mb-4">{item.description}</p>
              </div>

              <div className="pt-4 border-t border-purple-500/10 flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-950/60 text-gray-400">
                  #{item.tag}
                </span>

                <a
                  href={item.link}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-1.5 rounded-xl btn-cyber-primary text-xs font-semibold flex items-center gap-1.5"
                >
                  <span>{item.type === "PDF Note" ? "Download PDF" : "Open Link"}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          );
        })}
      </div>

    </div>
  );
}
