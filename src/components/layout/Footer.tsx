"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Terminal, Send, Sparkles, Heart } from "lucide-react";
import { GithubIcon, TwitterIcon, YoutubeIcon } from "@/components/ui/BrandIcons";
import { useApp } from "@/lib/store";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState("");
  const { addToast } = useApp();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    addToast("Subscribed to Learn With Shiyan AI Newsletter!", "success");
    setEmail("");
  };

  return (
    <footer className="w-full bg-[#040308] border-t border-purple-500/20 pt-16 pb-12 relative overflow-hidden">
      {/* Radial Background Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-purple-900/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 p-[1px] glow-purple">
                <div className="w-full h-full bg-[#0d0a1a] rounded-[11px] flex items-center justify-center">
                  <Terminal className="w-5 h-5 text-purple-400" />
                </div>
              </div>
              <span className="font-bold text-xl text-white tracking-tight">Learn With Shiyan</span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Empowering the next generation of Generative AI Developers. Master Python, PyTorch, RAG architectures, Autonomous AI Agents, and Model Context Protocol (MCP).
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="https://github.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-purple-300 hover:border-purple-500/50 transition-colors">
                <GithubIcon className="w-4 h-4" />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-purple-300 hover:border-purple-500/50 transition-colors">
                <TwitterIcon className="w-4 h-4" />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer" className="w-9 h-9 rounded-lg glass-panel flex items-center justify-center text-gray-400 hover:text-purple-300 hover:border-purple-500/50 transition-colors">
                <YoutubeIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              Learning Path
            </h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-mono">
              <li><Link href="/roadmap" className="hover:text-purple-300 transition-colors">AI Roadmap 2026</Link></li>
              <li><Link href="/courses" className="hover:text-purple-300 transition-colors">GenAI Developer Bootcamp</Link></li>
              <li><Link href="/projects" className="hover:text-purple-300 transition-colors">RAG & Agent Projects</Link></li>
              <li><Link href="/resources" className="hover:text-purple-300 transition-colors">Cheat Sheets & PDFs</Link></li>
            </ul>
          </div>

          {/* Platform */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Platform</h4>
            <ul className="space-y-2.5 text-sm text-gray-400 font-mono">
              <li><Link href="/blog" className="hover:text-purple-300 transition-colors">AI Blog & Insights</Link></li>
              <li><Link href="/about" className="hover:text-purple-300 transition-colors">About Shiyan</Link></li>
              <li><Link href="/dashboard" className="hover:text-purple-300 transition-colors">Student Dashboard</Link></li>
              <li><Link href="/admin" className="hover:text-purple-300 transition-colors">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">Join AI Dispatch</h4>
            <p className="text-gray-400 text-xs mb-3">Get weekly breakdowns on MCP, DeepSeek R1, and LangGraph architectures.</p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
              <input
                type="email"
                required
                placeholder="developer@shiyan.ai"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/20 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
              />
              <button
                type="submit"
                className="w-full py-2.5 rounded-xl btn-cyber-primary text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                Subscribe Free
              </button>
            </form>
          </div>
        </div>

        <div className="pt-8 border-t border-purple-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>© 2026 Learn With Shiyan. Built with Next.js, Framer Motion & Firebase.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>for Future AI Developers worldwide</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
