"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Code, Terminal, Bot, Zap } from "lucide-react";

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-12 pb-20 md:pt-20 md:pb-28 overflow-hidden">
      {/* Glow Orbs in Background */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute top-40 right-10 w-80 h-80 bg-pink-600/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-cyan-600/15 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Tagline Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-purple-500/40 text-purple-300 text-xs font-mono">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              <span>GENAI ACADEMY 2026</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-tight leading-[1.1]">
              Build. Learn. <br />
              <span className="text-gradient-purple">Create the Future.</span>
            </h1>

            {/* Subtitle */}
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Transform from a coding enthusiast into a high-demand <span className="text-purple-300 font-semibold">Generative AI Developer</span>. Master Python, PyTorch, RAG architectures, Autonomous AI Agents, and Model Context Protocol (MCP).
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/roadmap"
                className="px-6 py-3.5 rounded-xl btn-cyber-primary text-sm font-bold flex items-center gap-2 group"
              >
                <span>Explore AI Roadmap</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="/courses"
                className="px-6 py-3.5 rounded-xl btn-cyber-secondary text-sm font-bold flex items-center gap-2"
              >
                <Code className="w-4 h-4 text-purple-400" />
                <span>Browse Courses</span>
              </Link>
            </div>

            {/* Live Badges */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-purple-500/20 max-w-lg">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Terminal className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-bold text-xs">Hands-on</p>
                  <p className="text-gray-400 text-[11px]">Real AI Code</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-bold text-xs">AI Agents</p>
                  <p className="text-gray-400 text-[11px]">LangGraph & MCP</p>
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-white font-bold text-xs">Production</p>
                  <p className="text-gray-400 text-[11px]">Deploy Ready</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Hero Anime Illustration & Floating Glass Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-2xl overflow-hidden glass-panel border border-purple-500/40 glow-purple group">
              <Image
                src="/images/hero_anime_coder.jpg"
                alt="Student coding at night in futuristic setup"
                width={600}
                height={500}
                className="w-full h-auto object-cover group-hover:scale-105 transition-transform duration-700"
                priority
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07050e] via-transparent to-transparent opacity-80" />

              {/* Floating Glass Badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-4 left-4 p-3 rounded-xl glass-panel border border-purple-500/40 backdrop-blur-md flex items-center gap-2.5"
              >
                <div className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse" />
                <div>
                  <p className="text-xs font-bold text-white">Shiyan AI Terminal</p>
                  <p className="text-[10px] text-purple-300 font-mono">Status: Connected to MCP</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-6 right-6 p-3.5 rounded-xl glass-panel border border-pink-500/40 backdrop-blur-md flex items-center gap-3"
              >
                <Sparkles className="w-5 h-5 text-pink-400" />
                <div>
                  <p className="text-xs font-bold text-white">Daily Focus</p>
                  <p className="text-[10px] text-pink-300 font-mono">+120 XP Earned Today</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
