"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { FileCode, Bookmark, Download, ExternalLink, Sparkles } from "lucide-react";

export const FeaturedNotes: React.FC = () => {
  const { bookmarks, toggleBookmark } = useApp();

  const notes = [
    {
      id: "note-pytorch",
      title: "PyTorch Tensor Operations & Autograd Cheat Sheet",
      category: "Deep Learning",
      fileType: "PDF / Markdown",
      downloads: "4.2k",
      description: "Quick lookup table for tensor reshapes, broadcasting rules, gradient computations, and CUDA memory optimization."
    },
    {
      id: "note-rag",
      title: "Production RAG Sub-Query Routing & Reranking Blueprint",
      category: "RAG Systems",
      fileType: "Architecture Guide",
      downloads: "6.8k",
      description: "Detailed pipeline diagram showing how to route complex questions to specialized vector collections and apply Cohere rerankers."
    },
    {
      id: "note-mcp",
      title: "Model Context Protocol (MCP) TypeScript SDK Cheatsheet",
      category: "AI Agents",
      fileType: "Code Snippet",
      downloads: "3.5k",
      description: "Boilerplate template for creating custom stdio and HTTP SSE MCP servers for Claude Desktop & Cursor IDE."
    }
  ];

  return (
    <section className="py-16 relative z-10 bg-purple-950/10 border-y border-purple-500/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
              <Sparkles className="w-3.5 h-3.5" />
              <span>HANDY REFERENCE</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Featured AI Notes & Cheat Sheets
            </h2>
          </div>

          <Link
            href="/resources"
            className="text-purple-400 hover:text-purple-300 text-xs font-mono flex items-center gap-1.5"
          >
            <span>Browse All Resources</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {notes.map((note) => {
            const isBookmarked = bookmarks.includes(note.id);
            return (
              <div
                key={note.id}
                className="p-6 rounded-2xl glass-panel-interactive border border-purple-500/30 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/40 text-purple-300 border border-purple-500/20">
                      {note.category}
                    </span>
                    <button
                      onClick={() => toggleBookmark(note.id)}
                      className={`p-1.5 rounded-lg transition-colors ${
                        isBookmarked ? "text-amber-400 bg-amber-500/10" : "text-gray-400 hover:text-white"
                      }`}
                      title="Bookmark note"
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{note.title}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed mb-4">{note.description}</p>
                </div>

                <div className="pt-4 border-t border-purple-500/10 flex items-center justify-between">
                  <span className="text-[11px] text-gray-400 font-mono">{note.fileType}</span>
                  <Link
                    href="/resources"
                    className="px-3 py-1.5 rounded-lg bg-purple-600/20 text-purple-300 border border-purple-500/30 hover:bg-purple-600/40 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
