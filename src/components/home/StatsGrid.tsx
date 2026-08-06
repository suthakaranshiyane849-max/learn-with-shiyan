"use client";

import React from "react";
import { motion } from "framer-motion";
import { Users, CheckCircle, FolderGit2, Star } from "lucide-react";

export const StatsGrid: React.FC = () => {
  const stats = [
    { label: "Active AI Learners", value: "15,000+", icon: Users, color: "text-purple-400", border: "border-purple-500/30" },
    { label: "Roadmaps Completed", value: "8,400+", icon: CheckCircle, color: "text-emerald-400", border: "border-emerald-500/30" },
    { label: "AI Projects Built", value: "12,500+", icon: FolderGit2, color: "text-pink-400", border: "border-pink-500/30" },
    { label: "Student Rating", value: "4.95 / 5.0", icon: Star, color: "text-amber-400", border: "border-amber-500/30" },
  ];

  return (
    <section className="py-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className={`p-5 rounded-2xl glass-panel-interactive border ${stat.border} flex flex-col justify-between`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-gray-400 text-xs font-medium">{stat.label}</span>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <p className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
