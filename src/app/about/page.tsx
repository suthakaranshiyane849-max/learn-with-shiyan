"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Terminal, Sparkles, Code, Cpu, Award, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
            <Terminal className="w-3.5 h-3.5" />
            <span>THE SHIYAN MISSION</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Empowering the Next Era of <br />
            <span className="text-gradient-purple">Generative AI Architects</span>
          </h1>

          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            Welcome to <span className="text-purple-300 font-semibold">Learn With Shiyan</span>. We are dedicated to bridging the gap between theoretical AI concepts and production-grade software engineering.
          </p>

          <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
            Our mission is simple: eliminate fluff and deliver zero-BS, hands-on, high-density education on Python, PyTorch, RAG architectures, LangGraph agent swarms, and Anthropic's Model Context Protocol (MCP).
          </p>

          <div className="pt-4 flex items-center gap-4">
            <Link href="/roadmap" className="px-6 py-3 rounded-xl btn-cyber-primary text-xs font-bold flex items-center gap-2">
              <span>View AI Roadmap</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/contact" className="px-6 py-3 rounded-xl btn-cyber-secondary text-xs font-bold">
              Get in Touch
            </Link>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <div className="relative rounded-3xl overflow-hidden glass-panel border border-purple-500/40 glow-purple">
            <Image
              src="/images/hero_anime_coder.jpg"
              alt="Shiyan AI Academy Studio"
              width={500}
              height={450}
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      </div>

      {/* Core Values / Pillar Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        <div className="p-6 rounded-2xl glass-panel border border-purple-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-950/60 border border-purple-500/30 flex items-center justify-center text-purple-400">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Code-First Philosophy</h3>
          <p className="text-gray-300 text-xs leading-relaxed">
            Every concept is accompanied by runnable, production-quality Python or TypeScript code snippets you can deploy immediately.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-purple-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-pink-950/60 border border-pink-500/30 flex items-center justify-center text-pink-400">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Cutting-Edge Tech Stack</h3>
          <p className="text-gray-300 text-xs leading-relaxed">
            Stay ahead of the curve with real-time updates on DeepSeek R1, MCP protocols, vector databases, and multi-agent coordination.
          </p>
        </div>

        <div className="p-6 rounded-2xl glass-panel border border-purple-500/30 space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-950/60 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-white">Career Acceleration</h3>
          <p className="text-gray-300 text-xs leading-relaxed">
            Build a standout GitHub portfolio that proves your capabilities to top tech startups and enterprise AI leads.
          </p>
        </div>
      </div>

    </div>
  );
}
