"use client";

import React, { useState } from "react";
import { useApp } from "@/lib/store";
import { ResourceCategory, ResourceItem } from "@/lib/data";
import { 
  ShieldCheck, 
  PlusCircle, 
  Trash2, 
  FileText, 
  FolderGit2, 
  BookOpen, 
  Users, 
  Eye, 
  Search,
  Video,
  Download,
  Cpu,
  GraduationCap,
  Sparkles,
  Image as ImageIcon,
  ExternalLink
} from "lucide-react";

export default function AdminPage() {
  const { 
    courses, 
    projects, 
    blogs, 
    resources,
    addProject, 
    addBlog, 
    addCourse,
    addResource,
    deleteProject,
    deleteBlog,
    deleteCourse,
    deleteResource
  } = useApp();

  const [activeTab, setActiveTab] = useState<"resources" | "projects" | "blogs" | "courses">("resources");
  const [adminSearch, setAdminSearch] = useState("");

  // Resource Form
  const [resourceForm, setResourceForm] = useState<{
    title: string;
    category: ResourceCategory;
    type: "PDF Note" | "Course" | "YouTube" | "Paper" | "Cheat Sheet" | "Tool" | "Repo";
    authorOrSource: string;
    description: string;
    link: string;
    tag: string;
  }>({
    title: "",
    category: "Generative AI",
    type: "PDF Note",
    authorOrSource: "Shiyan AI Academy",
    description: "",
    link: "",
    tag: "Guide"
  });

  // Project Form
  const [projectForm, setProjectForm] = useState({
    title: "",
    description: "",
    difficulty: "Intermediate" as "Beginner" | "Intermediate" | "Advanced",
    githubUrl: "",
    demoUrl: "",
    techStack: "Next.js, LangChain, Python"
  });

  // Blog Form
  const [blogForm, setBlogForm] = useState({
    title: "",
    excerpt: "",
    category: "MCP Protocol" as "Generative AI" | "Agentic Workflows" | "RAG Systems" | "MCP Protocol" | "Career",
    readTime: "5 min read",
    content: "## Article Introduction\n\nWrite detailed article content here..."
  });

  const handleCreateResource = (e: React.FormEvent) => {
    e.preventDefault();
    if (!resourceForm.title || !resourceForm.link) return;

    addResource({
      id: `res-${Date.now()}`,
      title: resourceForm.title,
      category: resourceForm.category,
      type: resourceForm.type,
      authorOrSource: resourceForm.authorOrSource || "Learn With Shiyan",
      description: resourceForm.description || "Uploaded by Admin CMS",
      link: resourceForm.link,
      rating: 5.0,
      tag: resourceForm.tag || resourceForm.type
    });

    setResourceForm({
      title: "",
      category: "Generative AI",
      type: "PDF Note",
      authorOrSource: "Shiyan AI Academy",
      description: "",
      link: "",
      tag: "Guide"
    });
  };

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectForm.title || !projectForm.description) return;
    
    addProject({
      id: `proj-${Date.now()}`,
      title: projectForm.title,
      description: projectForm.description,
      difficulty: projectForm.difficulty,
      tags: ["AI", projectForm.difficulty],
      techStack: projectForm.techStack.split(",").map((s) => s.trim()),
      githubUrl: projectForm.githubUrl || "https://github.com",
      demoUrl: projectForm.demoUrl || "https://demo.app",
      starsCount: 1,
      image: "/images/hero_anime_coder.jpg"
    });

    setProjectForm({ title: "", description: "", difficulty: "Intermediate", githubUrl: "", demoUrl: "", techStack: "Next.js, LangChain, Python" });
  };

  const handleCreateBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogForm.title || !blogForm.excerpt) return;

    addBlog({
      id: `blog-${Date.now()}`,
      slug: blogForm.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      title: blogForm.title,
      excerpt: blogForm.excerpt,
      content: blogForm.content,
      category: blogForm.category,
      author: "Shiyan (Admin)",
      date: "Aug 06, 2026",
      readTime: blogForm.readTime,
      tags: ["AI", blogForm.category],
      coverImage: "/images/hero_anime_coder.jpg"
    });

    setBlogForm({ title: "", excerpt: "", category: "MCP Protocol", readTime: "5 min read", content: "" });
  };

  const filteredAdminResources = resources.filter((r) =>
    r.title.toLowerCase().includes(adminSearch.toLowerCase()) ||
    r.category.toLowerCase().includes(adminSearch.toLowerCase()) ||
    r.type.toLowerCase().includes(adminSearch.toLowerCase())
  );

  return (
    <div className="py-10 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Header Banner */}
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono mb-2">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ADMIN CMS CONTROL PANEL</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight">
            Learn With Shiyan CMS & Upload Studio
          </h1>
          <p className="text-gray-400 text-xs mt-1">
            Upload PDF Notes, Images, Blog Posts, Projects, AI Tools, YouTube Links, and Free Resources.
          </p>
        </div>
      </div>

      {/* Analytics Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl glass-panel border border-purple-500/30">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Total Resources Uploaded</span>
            <BookOpen className="w-4 h-4 text-purple-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{resources.length}</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-purple-500/30">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Published Projects</span>
            <FolderGit2 className="w-4 h-4 text-cyan-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{projects.length}</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-purple-500/30">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Published Articles</span>
            <FileText className="w-4 h-4 text-emerald-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{blogs.length}</p>
        </div>

        <div className="p-5 rounded-2xl glass-panel border border-purple-500/30">
          <div className="flex items-center justify-between text-xs text-gray-400 mb-1">
            <span>Active Courses</span>
            <GraduationCap className="w-4 h-4 text-pink-400" />
          </div>
          <p className="text-2xl font-bold text-white font-mono">{courses.length}</p>
        </div>
      </div>

      {/* Module Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-purple-500/20">
        <button
          onClick={() => setActiveTab("resources")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 ${
            activeTab === "resources"
              ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              : "glass-panel text-gray-400 hover:text-white"
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>Upload Resources / PDFs / Tools ({resources.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("projects")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 ${
            activeTab === "projects"
              ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              : "glass-panel text-gray-400 hover:text-white"
          }`}
        >
          <FolderGit2 className="w-4 h-4" />
          <span>Upload Projects ({projects.length})</span>
        </button>

        <button
          onClick={() => setActiveTab("blogs")}
          className={`px-5 py-2.5 rounded-xl text-xs font-bold shrink-0 transition-all flex items-center gap-2 ${
            activeTab === "blogs"
              ? "bg-purple-600 text-white border border-purple-400 shadow-[0_0_15px_rgba(168,85,247,0.3)]"
              : "glass-panel text-gray-400 hover:text-white"
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>Upload Articles ({blogs.length})</span>
        </button>
      </div>

      {/* Tab 1: Upload Resources (PDF Notes, YouTube, AI Tools, Free Resources) */}
      {activeTab === "resources" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Upload Form */}
          <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-purple-500/40 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-purple-400" />
              Upload PDF Note / Video / AI Tool
            </h2>

            <form onSubmit={handleCreateResource} className="space-y-3 text-xs">
              <div>
                <label className="text-gray-300 font-mono">Resource Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. PyTorch Tensors PDF / LangGraph Architecture"
                  value={resourceForm.title}
                  onChange={(e) => setResourceForm({ ...resourceForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-gray-300 font-mono">Domain Category</label>
                  <select
                    value={resourceForm.category}
                    onChange={(e) => setResourceForm({ ...resourceForm, category: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090714] border border-purple-500/30 text-white"
                  >
                    {[
                      "Python", "Mathematics", "Computer Science", "Machine Learning",
                      "Deep Learning", "Generative AI", "Prompt Engineering", "AI Agents",
                      "MCP", "Research Papers", "Projects", "Free Courses"
                    ].map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 font-mono">Resource Type</label>
                  <select
                    value={resourceForm.type}
                    onChange={(e) => setResourceForm({ ...resourceForm, type: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090714] border border-purple-500/30 text-white"
                  >
                    <option value="PDF Note">PDF Note</option>
                    <option value="YouTube">YouTube Video</option>
                    <option value="Tool">AI Tool</option>
                    <option value="Cheat Sheet">Cheat Sheet</option>
                    <option value="Course">Free Course</option>
                    <option value="Paper">Research Paper</option>
                    <option value="Repo">GitHub Repo</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-gray-300 font-mono">Resource URL / PDF Link *</label>
                <input
                  type="url"
                  required
                  placeholder="https://..."
                  value={resourceForm.link}
                  onChange={(e) => setResourceForm({ ...resourceForm, link: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500"
                />
              </div>

              <div>
                <label className="text-gray-300 font-mono">Author / Source</label>
                <input
                  type="text"
                  placeholder="Shiyan AI Academy / Stanford / Karpathy"
                  value={resourceForm.authorOrSource}
                  onChange={(e) => setResourceForm({ ...resourceForm, authorOrSource: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500"
                />
              </div>

              <div>
                <label className="text-gray-300 font-mono">Description</label>
                <textarea
                  rows={2}
                  placeholder="Short resource summary..."
                  value={resourceForm.description}
                  onChange={(e) => setResourceForm({ ...resourceForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl btn-cyber-primary font-bold flex items-center justify-center gap-2 mt-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Upload Resource</span>
              </button>
            </form>
          </div>

          {/* Resource Search & Management List */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h2 className="text-base font-bold text-white font-mono">Manage Uploaded Resources</h2>
              <div className="relative w-64">
                <Search className="w-3.5 h-3.5 text-purple-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Filter resources..."
                  value={adminSearch}
                  onChange={(e) => setAdminSearch(e.target.value)}
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs"
                />
              </div>
            </div>

            <div className="space-y-3 max-h-[600px] overflow-y-auto pr-1">
              {filteredAdminResources.map((r) => (
                <div key={r.id} className="p-4 rounded-2xl glass-panel border border-purple-500/30 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-900/60 text-purple-300 border border-purple-500/20">
                        {r.category}
                      </span>
                      <span className="text-[10px] font-mono text-gray-400">{r.type}</span>
                    </div>
                    <h3 className="text-sm font-bold text-white truncate">{r.title}</h3>
                    <p className="text-gray-400 text-xs truncate">By {r.authorOrSource}</p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a href={r.link} target="_blank" rel="noreferrer" className="p-2 text-purple-400 hover:text-white">
                      <ExternalLink className="w-4 h-4" />
                    </a>
                    <button
                      onClick={() => deleteResource(r.id)}
                      className="p-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                      title="Delete resource"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Projects */}
      {activeTab === "projects" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-purple-500/40 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-purple-400" />
              Upload New AI Project
            </h2>

            <form onSubmit={handleCreateProject} className="space-y-3 text-xs">
              <div>
                <label className="text-gray-300 font-mono">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Multi-Agent RAG Search"
                  value={projectForm.title}
                  onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500"
                />
              </div>

              <div>
                <label className="text-gray-300 font-mono">Description *</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Detailed project summary..."
                  value={projectForm.description}
                  onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white placeholder:text-gray-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-gray-300 font-mono">Difficulty</label>
                  <select
                    value={projectForm.difficulty}
                    onChange={(e) => setProjectForm({ ...projectForm, difficulty: e.target.value as any })}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#090714] border border-purple-500/30 text-white"
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>

                <div>
                  <label className="text-gray-300 font-mono">Tech Stack</label>
                  <input
                    type="text"
                    placeholder="Next.js, PyTorch, RAG"
                    value={projectForm.techStack}
                    onChange={(e) => setProjectForm({ ...projectForm, techStack: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl btn-cyber-primary font-bold flex items-center justify-center gap-2 mt-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Publish Project</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-base font-bold text-white font-mono">Published Projects</h2>
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="p-4 rounded-2xl glass-panel border border-purple-500/30 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white truncate">{p.title}</h3>
                    <p className="text-gray-400 text-xs truncate">{p.description}</p>
                  </div>

                  <button
                    onClick={() => deleteProject(p.id)}
                    className="p-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Blogs */}
      {activeTab === "blogs" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 p-6 rounded-3xl glass-panel border border-purple-500/40 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <PlusCircle className="w-4 h-4 text-purple-400" />
              Upload New Article
            </h2>

            <form onSubmit={handleCreateBlog} className="space-y-3 text-xs">
              <div>
                <label className="text-gray-300 font-mono">Article Title *</label>
                <input
                  type="text"
                  required
                  placeholder="Article title..."
                  value={blogForm.title}
                  onChange={(e) => setBlogForm({ ...blogForm, title: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white"
                />
              </div>

              <div>
                <label className="text-gray-300 font-mono">Excerpt *</label>
                <textarea
                  required
                  rows={2}
                  placeholder="Short teaser..."
                  value={blogForm.excerpt}
                  onChange={(e) => setBlogForm({ ...blogForm, excerpt: e.target.value })}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl btn-cyber-primary font-bold flex items-center justify-center gap-2 mt-2"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Publish Article</span>
              </button>
            </form>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <h2 className="text-base font-bold text-white font-mono">Published Articles</h2>
            <div className="space-y-3">
              {blogs.map((b) => (
                <div key={b.id} className="p-4 rounded-2xl glass-panel border border-purple-500/30 flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <h3 className="text-sm font-bold text-white truncate">{b.title}</h3>
                    <p className="text-gray-400 text-xs truncate">{b.excerpt}</p>
                  </div>

                  <button
                    onClick={() => deleteBlog(b.id)}
                    className="p-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
