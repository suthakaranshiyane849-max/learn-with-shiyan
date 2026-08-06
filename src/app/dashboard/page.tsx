"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { 
  User, 
  Flame, 
  BookOpen, 
  Bookmark, 
  CheckCircle2, 
  Trophy, 
  Sparkles,
  ArrowRight,
  TrendingUp,
  Clock,
  ShieldCheck
} from "lucide-react";

export default function DashboardPage() {
  const { user, completedNodes, bookmarks, focusTasks, dailyStreak } = useApp();

  const totalXP = (completedNodes.length * 50) + (focusTasks.filter(t => t.completed).length * 20) + 300;

  return (
    <div className="py-10 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* User Welcome Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          {user?.photoURL ? (
            <img src={user.photoURL} alt="User Avatar" className="w-16 h-16 rounded-2xl border-2 border-purple-400 object-cover shadow-xl" />
          ) : (
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
              {user?.displayName?.[0] || "A"}
            </div>
          )}
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                Welcome back, {user?.displayName || "AI Learner"}!
              </h1>
              <span className="px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 text-[10px] font-mono border border-purple-500/30">
                PRO LEARNER
              </span>
            </div>
            <p className="text-gray-400 text-xs mt-1 font-mono">{user?.email || "learner@shiyan.ai"}</p>
          </div>
        </div>

        {/* Quick Stats Badges */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="px-4 py-2.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center gap-2 text-xs font-bold">
            <Flame className="w-4 h-4 fill-amber-400 animate-pulse" />
            <span>{dailyStreak} Day Streak</span>
          </div>

          <div className="px-4 py-2.5 rounded-2xl bg-purple-950/80 border border-purple-500/40 text-purple-300 flex items-center gap-2 text-xs font-bold">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>{totalXP} Total XP</span>
          </div>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column (8 cols): Continue Learning & Progress */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Continue Learning Card */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <BookOpen className="w-5 h-5 text-purple-400" />
                Continue Learning Track
              </h2>
              <span className="text-xs font-mono text-purple-300">Generative AI BootCamp</span>
            </div>

            <div className="p-5 rounded-2xl bg-purple-950/40 border border-purple-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/60 text-purple-300">
                  MODULE 2 • LESSON 3
                </span>
                <h3 className="text-base font-bold text-white">Hybrid Vector Search with Cohere Reranker</h3>
                <p className="text-gray-400 text-xs">Estimated remaining time: 25 mins</p>
              </div>

              <Link
                href="/courses/genai-developer-bootcamp"
                className="px-5 py-2.5 rounded-xl btn-cyber-primary text-xs font-bold shrink-0 flex items-center gap-2"
              >
                <span>Resume Lesson</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Progress Metrics & Weekly Activity Chart */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-emerald-400" />
                Learning Progress & Hours Spent
              </h2>
              <span className="text-xs text-gray-400 font-mono">This Week: 18.5 Hours</span>
            </div>

            {/* Visual Simulated Bar Chart */}
            <div className="pt-4 flex items-end justify-between gap-2 h-36 border-b border-purple-500/20 pb-2">
              {[
                { day: "Mon", hrs: 2.5, percent: "40%" },
                { day: "Tue", hrs: 4.0, percent: "70%" },
                { day: "Wed", hrs: 3.2, percent: "55%" },
                { day: "Thu", hrs: 5.0, percent: "90%" },
                { day: "Fri", hrs: 3.8, percent: "65%" },
                { day: "Sat", hrs: 2.0, percent: "35%" },
                { day: "Sun", hrs: 4.5, percent: "80%" },
              ].map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                  <div className="w-full max-w-[32px] rounded-t-lg bg-purple-950/60 border-t border-purple-500/40 relative group overflow-hidden">
                    <div
                      style={{ height: d.percent }}
                      className="w-full bg-gradient-to-t from-purple-600 to-pink-500 group-hover:from-purple-500 group-hover:to-cyan-400 transition-all rounded-t-lg"
                    />
                  </div>
                  <span className="text-[10px] font-mono text-gray-400">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column (4 cols): Completed Roadmaps & Saved Bookmarks */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Completed Roadmaps */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Completed Roadmap Milestones
            </h2>
            <div className="space-y-2">
              {completedNodes.map((id) => (
                <div key={id} className="p-3 rounded-xl bg-purple-950/40 border border-purple-500/20 text-xs text-purple-200 font-mono flex items-center justify-between">
                  <span className="capitalize">{id.replace("-", " ")}</span>
                  <span className="text-emerald-400 font-bold">+50 XP</span>
                </div>
              ))}
            </div>
          </div>

          {/* Saved Bookmarks */}
          <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 space-y-3">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Bookmark className="w-4 h-4 text-amber-400" />
              Saved Bookmarks ({bookmarks.length})
            </h2>
            <div className="space-y-2">
              {bookmarks.map((b) => (
                <div key={b} className="p-3 rounded-xl bg-purple-900/20 border border-purple-500/20 text-xs text-gray-300 font-mono flex items-center justify-between">
                  <span className="truncate max-w-[180px]">{b}</span>
                  <Link href="/resources" className="text-purple-400 hover:text-purple-300 text-[10px]">
                    View
                  </Link>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
