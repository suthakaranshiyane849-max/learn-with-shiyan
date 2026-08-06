"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FEATURED_PROJECTS } from "@/lib/data";
import { FolderGit2, ExternalLink, Star, ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export const ProjectsSection: React.FC = () => {
  return (
    <section className="py-16 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-mono mb-2">
              <FolderGit2 className="w-3.5 h-3.5" />
              <span>PORTFOLIO BUILDER</span>
            </div>
            <h2 className="text-3xl font-extrabold text-white tracking-tight">
              Latest AI Projects & Micro-Apps
            </h2>
            <p className="text-gray-400 text-sm mt-2 max-w-xl">
              Build real-world production projects that stand out to AI recruiters and tech leads.
            </p>
          </div>

          <Link
            href="/projects"
            className="px-5 py-2.5 rounded-xl btn-cyber-secondary text-xs font-bold inline-flex items-center gap-2"
          >
            <span>Explore All Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.slice(0, 2).map((project) => (
            <div
              key={project.id}
              className="rounded-2xl glass-panel-interactive border border-purple-500/30 overflow-hidden flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 w-full bg-[#0d0a1a] overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d0a1a] via-[#0d0a1a]/40 to-transparent" />
                  
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-purple-950/80 text-purple-300 border border-purple-500/40 backdrop-blur-md">
                      {project.difficulty}
                    </span>
                  </div>

                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/60 text-amber-400 text-xs font-mono backdrop-blur-md border border-amber-500/30">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{project.starsCount}</span>
                  </div>
                </div>

                <div className="p-6 space-y-3">
                  <h3 className="text-xl font-bold text-white group-hover:text-purple-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-xs leading-relaxed">
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] px-2 py-0.5 rounded bg-purple-900/30 text-purple-300 border border-purple-500/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-6 pt-0 flex items-center gap-3">
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl bg-purple-950/60 border border-purple-500/40 hover:bg-purple-900/60 text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Code</span>
                </a>
                <a
                  href={project.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex-1 py-2.5 rounded-xl btn-cyber-primary text-xs font-semibold flex items-center justify-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Demo</span>
                </a>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
