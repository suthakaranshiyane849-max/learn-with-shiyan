"use client";

import React from "react";
import { useApp } from "@/lib/store";
import { motion } from "framer-motion";
import { CheckSquare, Square, Flame, Sparkles, Trophy } from "lucide-react";

export const TodayFocusChecklist: React.FC = () => {
  const { focusTasks, toggleFocusTask } = useApp();

  const completedCount = focusTasks.filter((t) => t.completed).length;
  const progressPercent = Math.round((completedCount / focusTasks.length) * 100);
  const totalEarnedXP = focusTasks
    .filter((t) => t.completed)
    .reduce((acc, t) => acc + t.points, 0);

  return (
    <section className="py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-purple-500/30 relative overflow-hidden">
          
          {/* Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-purple-400 text-xs font-mono mb-1">
                <Sparkles className="w-4 h-4" />
                <span>DAILY STUDENT MISSION</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Today's Focus Checklist
              </h2>
            </div>

            {/* XP Badge & Progress */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-purple-950/60 border border-purple-500/40 text-purple-300 text-xs font-bold">
                <Trophy className="w-4 h-4 text-amber-400" />
                <span>{totalEarnedXP} XP Earned</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold">
                <Flame className="w-4 h-4" />
                <span>{progressPercent}% Complete</span>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="w-full h-2 rounded-full bg-purple-950/80 mb-6 overflow-hidden border border-purple-500/20">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.5 }}
              className="h-full bg-gradient-to-r from-purple-500 via-pink-500 to-amber-400"
            />
          </div>

          {/* Checklist Items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {focusTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => toggleFocusTask(task.id)}
                className={`p-4 rounded-xl text-left transition-all flex items-center gap-3.5 border ${
                  task.completed
                    ? "bg-purple-950/30 border-purple-500/20 opacity-75"
                    : "glass-panel-interactive border-purple-500/30"
                }`}
              >
                {task.completed ? (
                  <CheckSquare className="w-5 h-5 text-emerald-400 shrink-0" />
                ) : (
                  <Square className="w-5 h-5 text-gray-500 shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <p
                    className={`text-sm font-medium ${
                      task.completed ? "line-through text-gray-400" : "text-white"
                    }`}
                  >
                    {task.task}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/40 text-purple-300 border border-purple-500/20">
                      {task.category}
                    </span>
                    <span className="text-[10px] text-amber-400 font-mono">
                      +{task.points} XP
                    </span>
                  </div>
                </div>
              </button>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
