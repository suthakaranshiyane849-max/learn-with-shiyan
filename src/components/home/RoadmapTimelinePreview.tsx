"use client";

import React from "react";
import Link from "next/link";
import { ROADMAP_NODES } from "@/lib/data";
import { useApp } from "@/lib/store";
import { ArrowRight, CheckCircle2, Circle, Sparkles, MapPin } from "lucide-react";

export const RoadmapTimelinePreview: React.FC = () => {
  const { completedNodes } = useApp();
  const previewNodes = ROADMAP_NODES.slice(0, 6);

  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
              <MapPin className="w-3.5 h-3.5" />
              <span>THE CURRICULUM</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Generative AI Learning Path
            </h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl">
              From zero programming experience to building production RAG platforms, multi-agent swarms, and custom MCP tools.
            </p>
          </div>

          <Link
            href="/roadmap"
            className="px-5 py-2.5 rounded-xl btn-cyber-secondary text-xs font-bold inline-flex items-center gap-2 self-start md:self-auto"
          >
            <span>View Full 14-Step Roadmap</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
          {previewNodes.map((node, index) => {
            const isCompleted = completedNodes.includes(node.id);
            return (
              <div
                key={node.id}
                className={`p-6 rounded-2xl glass-panel-interactive border relative flex flex-col justify-between ${
                  isCompleted
                    ? "border-emerald-500/40 bg-emerald-950/10"
                    : "border-purple-500/30"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono px-2.5 py-1 rounded-md bg-purple-900/40 text-purple-300 border border-purple-500/30">
                      Step {index + 1}
                    </span>
                    {isCompleted ? (
                      <span className="flex items-center gap-1 text-emerald-400 text-xs font-semibold">
                        <CheckCircle2 className="w-4 h-4" />
                        Completed
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-gray-500 text-xs">
                        <Circle className="w-4 h-4" />
                        In Progress
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white mb-2">{node.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-4">
                    {node.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {node.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="text-[10px] px-2 py-0.5 rounded bg-purple-950/60 text-purple-300 border border-purple-500/20"
                      >
                        {topic}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-purple-500/10 flex items-center justify-between text-xs text-gray-400 font-mono">
                  <span>~{node.estimatedHours} Hours</span>
                  <span className="text-purple-400 font-bold">{node.difficulty}</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
