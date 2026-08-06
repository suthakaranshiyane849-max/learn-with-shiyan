"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { useApp } from "@/lib/store";
import { 
  ArrowLeft, 
  PlayCircle, 
  CheckCircle2, 
  Clock, 
  Star, 
  BookOpen, 
  Sparkles,
  ShieldCheck,
  FileCode
} from "lucide-react";

export default function CourseDetailPage() {
  const params = useParams();
  const { courses, addToast } = useApp();
  
  const courseId = params.id as string;
  const course = courses.find((c) => c.id === courseId) || courses[0];

  const [activeLesson, setActiveLesson] = useState<{ title: string; duration: string }>(
    course.modules[0]?.lessons[0] || { title: "Course Overview & Setup", duration: "15 mins" }
  );

  const [completedLessons, setCompletedLessons] = useState<string[]>([]);

  const toggleLesson = (title: string) => {
    setCompletedLessons((prev) => {
      const exists = prev.includes(title);
      const updated = exists ? prev.filter((t) => t !== title) : [...prev, title];
      addToast(exists ? "Lesson marked incomplete" : "Lesson completed! +20 XP", exists ? "info" : "success");
      return updated;
    });
  };

  return (
    <div className="py-10 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Back Link */}
      <Link
        href="/courses"
        className="inline-flex items-center gap-2 text-xs text-purple-400 hover:text-purple-300 font-mono"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Courses
      </Link>

      {/* Header Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-mono px-3 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/30">
            {course.badge} • {course.level}
          </span>
          <div className="flex items-center gap-1 text-amber-400 text-xs font-mono">
            <Star className="w-4 h-4 fill-amber-400" />
            <span>{course.rating} / 5.0 Rating</span>
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{course.title}</h1>
        <p className="text-gray-300 text-sm leading-relaxed max-w-3xl">{course.description}</p>

        <div className="flex flex-wrap gap-6 pt-4 border-t border-purple-500/20 text-xs text-gray-400 font-mono">
          <span className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-purple-400" />
            Duration: {course.duration}
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Instructor: {course.instructor}
          </span>
        </div>
      </div>

      {/* Course Player & Modules Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Main Lesson Player Container */}
        <div className="lg:col-span-8 space-y-6">
          <div className="aspect-video w-full rounded-2xl glass-panel border border-purple-500/40 overflow-hidden relative flex items-center justify-center bg-[#090714] glow-purple">
            <div className="text-center space-y-4 p-6">
              <PlayCircle className="w-16 h-16 text-purple-400 mx-auto animate-pulse" />
              <div>
                <h3 className="text-xl font-bold text-white mb-1">{activeLesson.title}</h3>
                <p className="text-xs text-purple-300 font-mono">Duration: {activeLesson.duration}</p>
              </div>
              <button
                onClick={() => toggleLesson(activeLesson.title)}
                className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
                  completedLessons.includes(activeLesson.title)
                    ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                    : "btn-cyber-primary"
                }`}
              >
                {completedLessons.includes(activeLesson.title)
                  ? "✓ Lesson Completed"
                  : "Mark Lesson as Completed"}
              </button>
            </div>
          </div>

          {/* Lesson Code Snippet Reference */}
          <div className="p-6 rounded-2xl glass-panel border border-purple-500/30 space-y-3 font-mono">
            <div className="flex items-center justify-between text-xs text-purple-300 border-b border-purple-500/20 pb-2">
              <span className="flex items-center gap-2">
                <FileCode className="w-4 h-4 text-purple-400" />
                Lesson Notes & Code Reference
              </span>
              <span>Python 3.12+ / PyTorch</span>
            </div>
            <pre className="text-xs text-gray-300 bg-[#07050e] p-4 rounded-xl overflow-x-auto border border-purple-500/20">
{`# Example Code Snippet for: ${activeLesson.title}
import torch
import torch.nn as nn

class CyberAgentNetwork(nn.Module):
    def __init__(self, input_dim: int, hidden_dim: int):
        super().__init__()
        self.fc1 = nn.Linear(input_dim, hidden_dim)
        self.relu = nn.ReLU()
        self.fc2 = nn.Linear(hidden_dim, 1)

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.fc2(self.relu(self.fc1(x)))

print("Lesson environment ready.")`}
            </pre>
          </div>
        </div>

        {/* Course Modules Sidebar */}
        <div className="lg:col-span-4 space-y-4">
          <h2 className="text-lg font-bold text-white flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" />
            Course Curriculum
          </h2>

          <div className="space-y-4">
            {course.modules.map((mod, mIdx) => (
              <div key={mIdx} className="rounded-2xl glass-panel border border-purple-500/30 overflow-hidden">
                <div className="p-4 bg-purple-950/40 border-b border-purple-500/20">
                  <h3 className="text-xs font-bold text-white font-mono">{mod.title}</h3>
                </div>
                <div className="p-2 space-y-1">
                  {mod.lessons.map((les, lIdx) => {
                    const isSelected = activeLesson.title === les.title;
                    const isDone = completedLessons.includes(les.title);
                    return (
                      <button
                        key={lIdx}
                        onClick={() => setActiveLesson(les)}
                        className={`w-full p-3 rounded-xl text-left text-xs transition-all flex items-center justify-between ${
                          isSelected
                            ? "bg-purple-600/30 text-white border border-purple-500/50"
                            : "text-gray-300 hover:bg-purple-950/30"
                        }`}
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {isDone ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          ) : (
                            <PlayCircle className="w-4 h-4 text-purple-400 shrink-0" />
                          )}
                          <span className="truncate">{les.title}</span>
                        </div>
                        <span className="text-[10px] text-gray-400 font-mono shrink-0 ml-2">{les.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
}
