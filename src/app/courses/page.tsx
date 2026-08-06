"use client";

import React from "react";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { BookOpen, Star, Clock, Users, PlayCircle, Sparkles } from "lucide-react";

export default function CoursesPage() {
  const { courses } = useApp();

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Sparkles className="w-3.5 h-3.5" />
          <span>PRODUCTION-READY CURRICULUM</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Generative AI Developer Courses
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Comprehensive, project-driven bootcamps designed to take you from foundational Python & vector math to deploying multi-agent swarms with MCP.
        </p>
      </div>

      {/* Courses Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {courses.map((course) => (
          <div
            key={course.id}
            className="rounded-3xl glass-panel-interactive border border-purple-500/30 overflow-hidden flex flex-col justify-between group"
          >
            <div className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-mono px-3 py-1 rounded-full bg-purple-900/60 text-purple-300 border border-purple-500/30">
                  {course.badge}
                </span>
                <div className="flex items-center gap-1 text-amber-400 text-xs font-mono">
                  <Star className="w-4 h-4 fill-amber-400" />
                  <span>{course.rating}</span>
                </div>
              </div>

              <h2 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                {course.title}
              </h2>

              <p className="text-gray-300 text-xs leading-relaxed">
                {course.description}
              </p>

              <div className="space-y-2 pt-2 border-t border-purple-500/10 text-xs text-gray-400 font-mono">
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-purple-400" />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-pink-400" />
                    {course.enrolledStudents.toLocaleString()} Enrolled
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span>Instructor: {course.instructor}</span>
                  <span className="text-purple-300 font-bold">{course.modulesCount} Modules</span>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0">
              <Link
                href={`/courses/${course.id}`}
                className="w-full py-3 rounded-xl btn-cyber-primary text-xs font-bold flex items-center justify-center gap-2"
              >
                <PlayCircle className="w-4 h-4" />
                <span>Start Learning Now</span>
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
