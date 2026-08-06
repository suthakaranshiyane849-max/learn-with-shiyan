"use client";

import React from "react";
import { MessageSquare, Send, Users, Sparkles, CheckCircle2 } from "lucide-react";
import { useApp } from "@/lib/store";

export const CommunitySection: React.FC = () => {
  const { addToast } = useApp();

  const testimonials = [
    {
      name: "Marcus Vance",
      role: "GenAI Engineer @ TechCorp",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
      quote: "Learn With Shiyan's MCP and RAG guides were a game changer. I transitioned from frontend dev to Senior AI Agent Engineer in 4 months!"
    },
    {
      name: "Elena Rostova",
      role: "AI Researcher",
      avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150",
      quote: "The anime futuristic UI, structured roadmaps, and hands-on PyTorch projects made learning complex deep learning concepts effortless."
    }
  ];

  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Community Join Box */}
          <div className="lg:col-span-6 p-8 rounded-3xl glass-panel border border-purple-500/40 relative overflow-hidden space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono">
              <Users className="w-3.5 h-3.5" />
              <span>GLOBAL AI DISCORD COMMUNITY</span>
            </div>

            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Join 15,000+ Generative AI Builders
            </h2>

            <p className="text-gray-300 text-sm leading-relaxed">
              Connect with fellow AI developers, share prompt engineering breakthroughs, get code reviews on your LangGraph agents, and participate in weekly live hackathons.
            </p>

            <ul className="space-y-2 text-xs text-gray-300">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Weekly Live Code Reviews & RAG Architecture Audits</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Exclusive MCP & DeepSeek R1 Boilerplates</span>
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Direct Q&A with Shiyan and AI Industry Mentors</span>
              </li>
            </ul>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => addToast("Redirecting to Discord Community...", "info")}
                className="px-6 py-3 rounded-xl btn-cyber-primary text-xs font-bold flex items-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Join Discord (Free)</span>
              </button>
              <button
                onClick={() => addToast("Redirecting to Telegram AI Channel...", "info")}
                className="px-6 py-3 rounded-xl btn-cyber-secondary text-xs font-bold flex items-center gap-2"
              >
                <Send className="w-4 h-4 text-cyan-400" />
                <span>Telegram Dispatch</span>
              </button>
            </div>
          </div>

          {/* Testimonials */}
          <div className="lg:col-span-6 space-y-4">
            {testimonials.map((t, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-panel-interactive border border-purple-500/30 space-y-3"
              >
                <p className="text-gray-300 text-xs italic leading-relaxed">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3 pt-2">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-10 h-10 rounded-full border border-purple-500/40 object-cover"
                  />
                  <div>
                    <h4 className="text-white font-bold text-sm">{t.name}</h4>
                    <p className="text-purple-300 text-[11px] font-mono">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
};
