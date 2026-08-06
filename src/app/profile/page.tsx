"use client";

import React from "react";
import { useApp } from "@/lib/store";
import { User, Award, Flame, CheckCircle2, Bookmark, Trophy, ShieldCheck } from "lucide-react";

export default function ProfilePage() {
  const { user, completedNodes, bookmarks, dailyStreak } = useApp();

  return (
    <div className="py-12 relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Profile Card */}
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
        {user?.photoURL ? (
          <img src={user.photoURL} alt="Avatar" className="w-24 h-24 rounded-full border-2 border-purple-400 object-cover shadow-xl" />
        ) : (
          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-purple-600 to-pink-500 flex items-center justify-center text-white text-3xl font-bold">
            {user?.displayName?.[0] || "A"}
          </div>
        )}

        <div className="space-y-2 flex-1">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold text-white">{user?.displayName || "AI Learner"}</h1>
            <span className="px-2.5 py-0.5 rounded-full bg-purple-500/20 text-purple-300 text-xs font-mono border border-purple-500/30">
              Verified Student
            </span>
          </div>

          <p className="text-gray-400 text-xs font-mono">{user?.email || "learner@shiyan.ai"}</p>
          <p className="text-gray-300 text-xs leading-relaxed max-w-xl">
            Passionate Generative AI Student building production RAG systems, AI Agents with LangGraph, and custom MCP tools at Learn With Shiyan.
          </p>
        </div>
      </div>

      {/* Badges & Achievements */}
      <div className="p-6 rounded-3xl glass-panel border border-purple-500/30 space-y-4">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Award className="w-5 h-5 text-amber-400" />
          Earned AI Developer Badges
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center space-y-1">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto mb-2">
              <Flame className="w-5 h-5 fill-amber-400" />
            </div>
            <p className="text-xs font-bold text-white">7-Day Streak</p>
            <p className="text-[10px] text-gray-400 font-mono">Consistency Master</p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center space-y-1">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center mx-auto mb-2">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-white">Python Pioneer</p>
            <p className="text-[10px] text-gray-400 font-mono">Foundations Done</p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center space-y-1">
            <div className="w-10 h-10 rounded-xl bg-pink-500/20 text-pink-400 flex items-center justify-center mx-auto mb-2">
              <Trophy className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-white">RAG Architect</p>
            <p className="text-[10px] text-gray-400 font-mono">Vector DB Master</p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/30 text-center space-y-1">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto mb-2">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <p className="text-xs font-bold text-white">MCP Certified</p>
            <p className="text-[10px] text-gray-400 font-mono">Model Protocol</p>
          </div>
        </div>
      </div>

    </div>
  );
}
