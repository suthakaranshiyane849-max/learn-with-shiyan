"use client";

import React from "react";
import { Cpu, Terminal, Database, Code2, Layers, Sparkles } from "lucide-react";

export const AIToolsSection: React.FC = () => {
  const tools = [
    { name: "Ollama", role: "Local LLM Runner", desc: "Execute DeepSeek R1 & Llama 3 locally", icon: Terminal, color: "text-emerald-400" },
    { name: "Pinecone", role: "Vector Database", desc: "Ultra-fast similarity search for RAG", icon: Database, color: "text-cyan-400" },
    { name: "Cursor IDE", role: "AI Pair Programmer", desc: "Next-gen editor with agentic editing", icon: Code2, color: "text-purple-400" },
    { name: "LangChain", role: "AI Framework", desc: "Build agent chains and memory graphs", icon: Layers, color: "text-pink-400" },
    { name: "Hugging Face", role: "Model Hub", desc: "Discover 500k+ open-source AI models", icon: Cpu, color: "text-amber-400" },
    { name: "Anthropic MCP", role: "Model Context Protocol", desc: "Connect models to local files & APIs", icon: Sparkles, color: "text-purple-300" }
  ];

  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-extrabold text-white tracking-tight">
            Essential AI Developer Stack
          </h2>
          <p className="text-gray-400 text-sm mt-2">
            The industry-standard tools and frameworks you will master at Learn With Shiyan.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {tools.map((tool) => (
            <div
              key={tool.name}
              className="p-5 rounded-2xl glass-panel-interactive border border-purple-500/20 text-center flex flex-col items-center justify-center group"
            >
              <div className="w-12 h-12 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <tool.icon className={`w-6 h-6 ${tool.color}`} />
              </div>
              <h3 className="text-sm font-bold text-white mb-1">{tool.name}</h3>
              <p className="text-[11px] font-mono text-purple-300 mb-1">{tool.role}</p>
              <p className="text-[10px] text-gray-400 leading-tight">{tool.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
