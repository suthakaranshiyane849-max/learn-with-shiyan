"use client";

import React, { useState } from "react";
import { ROADMAP_NODES, RoadmapNode } from "@/lib/data";
import { useApp } from "@/lib/store";
import { 
  CheckCircle2, 
  Circle, 
  Sparkles, 
  MapPin, 
  ExternalLink, 
  Clock, 
  BookOpen, 
  X,
  Filter,
  Flame,
  Award
} from "lucide-react";

export default function RoadmapPage() {
  const { completedNodes, toggleNodeCompletion } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeModalNode, setActiveModalNode] = useState<RoadmapNode | null>(null);

  const categories = ["All", "Foundations", "Core AI", "Generative AI", "Advanced Systems", "Career"];

  const filteredNodes = selectedCategory === "All"
    ? ROADMAP_NODES
    : ROADMAP_NODES.filter((n) => n.category === selectedCategory);

  const completionPercentage = Math.round((completedNodes.length / ROADMAP_NODES.length) * 100);

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple relative overflow-hidden space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <MapPin className="w-3.5 h-3.5" />
          <span>OFFICIAL 2026 AI DEVELOPER ROADMAP</span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Generative AI & Agentic Architect Roadmap
        </h1>
        
        <p className="text-gray-300 text-sm sm:text-base max-w-3xl leading-relaxed">
          Master the complete path from absolute programming fundamentals to building production Autonomous Multi-Agent Swarms, Model Context Protocol (MCP) servers, and RAG systems.
        </p>

        {/* Overall Completion Progress */}
        <div className="pt-4 border-t border-purple-500/20 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          <div>
            <div className="flex justify-between text-xs text-gray-300 mb-1.5 font-mono">
              <span>Roadmap Progress</span>
              <span className="text-purple-300 font-bold">{completedNodes.length} / {ROADMAP_NODES.length} Steps ({completionPercentage}%)</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-purple-950/80 overflow-hidden border border-purple-500/30">
              <div
                style={{ width: `${completionPercentage}%` }}
                className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-emerald-400 transition-all duration-500"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-2 text-xs font-bold">
              <Flame className="w-4 h-4 fill-amber-400" />
              <span>Streak Bonus: +250 XP Active</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 flex items-center gap-2 text-xs font-bold">
              <Award className="w-4 h-4 text-purple-400" />
              <span>Certificate Unlocks at 100%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        <span className="text-xs text-gray-400 font-mono flex items-center gap-1 shrink-0 pr-2">
          <Filter className="w-3.5 h-3.5" />
          Filter Track:
        </span>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold shrink-0 transition-all ${
              selectedCategory === cat
                ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.4)]"
                : "glass-panel text-gray-400 hover:text-white hover:border-purple-500/40"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Roadmap Step Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredNodes.map((node, index) => {
          const isCompleted = completedNodes.includes(node.id);
          return (
            <div
              key={node.id}
              className={`p-6 rounded-2xl glass-panel-interactive border transition-all flex flex-col justify-between ${
                isCompleted
                  ? "border-emerald-500/40 bg-emerald-950/15"
                  : "border-purple-500/30"
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-purple-900/40 text-purple-300 border border-purple-500/20">
                    {node.category}
                  </span>
                  
                  <button
                    onClick={() => toggleNodeCompletion(node.id)}
                    className={`flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-lg border transition-all ${
                      isCompleted
                        ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30"
                        : "bg-purple-950/40 text-gray-400 border-purple-500/20 hover:text-white hover:border-purple-500/40"
                    }`}
                  >
                    {isCompleted ? (
                      <>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        Completed
                      </>
                    ) : (
                      <>
                        <Circle className="w-3.5 h-3.5" />
                        Mark Done
                      </>
                    )}
                  </button>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{node.title}</h3>
                <p className="text-gray-300 text-xs leading-relaxed mb-4">
                  {node.description}
                </p>

                {/* Topics Preview */}
                <div className="space-y-1.5 mb-4">
                  {node.topics.map((topic) => (
                    <div key={topic} className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-purple-400" />
                      <span>{topic}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-purple-500/10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                  <Clock className="w-3.5 h-3.5 text-purple-400" />
                  <span>{node.estimatedHours} Hours</span>
                </div>

                <button
                  onClick={() => setActiveModalNode(node)}
                  className="px-3.5 py-1.5 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30 hover:bg-purple-600/40 text-xs font-semibold flex items-center gap-1"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Study Guide</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Node Detail Modal */}
      {activeModalNode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          <div className="max-w-2xl w-full glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/50 glow-purple relative space-y-6 max-h-[90vh] overflow-y-auto">
            
            <button
              onClick={() => setActiveModalNode(null)}
              className="absolute top-6 right-6 p-2 rounded-xl text-gray-400 hover:text-white hover:bg-purple-950/40"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 border border-purple-500/30">
                {activeModalNode.category} • {activeModalNode.difficulty}
              </span>
              <h2 className="text-2xl font-bold text-white">{activeModalNode.title}</h2>
              <p className="text-gray-300 text-sm leading-relaxed">{activeModalNode.description}</p>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-purple-300 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Key Topics to Master
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {activeModalNode.topics.map((t) => (
                  <div key={t} className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-gray-200 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-sm font-bold text-purple-300 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Recommended Handouts & Links
              </h3>
              <div className="space-y-2">
                {activeModalNode.resources.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-xl bg-purple-900/20 border border-purple-500/30 hover:bg-purple-900/40 text-xs text-purple-200 flex items-center justify-between transition-colors"
                  >
                    <span>{res.name} ({res.type})</span>
                    <ExternalLink className="w-4 h-4 text-purple-400" />
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-purple-500/20 flex items-center justify-between">
              <button
                onClick={() => {
                  toggleNodeCompletion(activeModalNode.id);
                }}
                className="px-5 py-2.5 rounded-xl btn-cyber-primary text-xs font-bold flex items-center gap-2"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {completedNodes.includes(activeModalNode.id)
                    ? "Mark as Incomplete"
                    : "Complete Node (+50 XP)"}
                </span>
              </button>

              <button
                onClick={() => setActiveModalNode(null)}
                className="px-5 py-2.5 rounded-xl btn-cyber-secondary text-xs font-bold"
              >
                Close Guide
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
