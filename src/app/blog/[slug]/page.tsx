"use client";

import React from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BLOG_POSTS } from "@/lib/data";
import { ArrowLeft, Clock, Calendar, User, Tag, Share2 } from "lucide-react";
import { useApp } from "@/lib/store";

export default function BlogDetailPage() {
  const params = useParams();
  const { addToast } = useApp();
  
  const slug = params.slug as string;
  const post = BLOG_POSTS.find((p) => p.slug === slug) || BLOG_POSTS[0];

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      addToast("Article link copied to clipboard!", "success");
    }
  };

  return (
    <div className="py-12 relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      
      {/* Back link */}
      <Link
        href="/blog"
        className="inline-flex items-center gap-2 text-xs text-purple-400 hover:text-purple-300 font-mono"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Articles
      </Link>

      {/* Article Header */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-xs text-purple-300 font-mono">
          <span className="px-3 py-1 rounded-full bg-purple-950/80 border border-purple-500/30">
            {post.category}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3.5 h-3.5 text-purple-400" />
            {post.date}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-pink-400" />
            {post.readTime}
          </span>
        </div>

        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
          {post.title}
        </h1>

        <div className="flex items-center justify-between pt-4 border-t border-purple-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-purple-900/60 border border-purple-500/40 flex items-center justify-center text-purple-300 font-bold text-sm">
              S
            </div>
            <div>
              <p className="text-white text-xs font-bold">{post.author}</p>
              <p className="text-gray-400 text-[11px]">GenAI Academy Lead</p>
            </div>
          </div>

          <button
            onClick={handleShare}
            className="p-2.5 rounded-xl glass-panel border border-purple-500/30 text-gray-300 hover:text-white hover:border-purple-500/50 flex items-center gap-2 text-xs"
          >
            <Share2 className="w-4 h-4 text-purple-400" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Cover Image */}
      <div className="relative h-72 sm:h-96 w-full rounded-3xl overflow-hidden glass-panel border border-purple-500/40 glow-purple">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
        />
      </div>

      {/* Article Content Container */}
      <article className="p-8 rounded-3xl glass-panel border border-purple-500/30 space-y-6 text-gray-200 text-sm leading-relaxed font-sans">
        <div className="prose prose-invert max-w-none space-y-4">
          <p className="text-base text-gray-300 leading-relaxed font-medium">
            {post.excerpt}
          </p>

          <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 text-xs font-mono text-purple-200 space-y-2">
            <p className="font-bold text-white">KEY TAKEAWAYS:</p>
            <ul className="list-disc list-inside space-y-1 text-gray-300">
              <li>Understand the core specifications of Anthropic Model Context Protocol.</li>
              <li>Implement robust hybrid search combining BM25 keyword matrices and dense vectors.</li>
              <li>Optimizing latency for real-time generative streams.</li>
            </ul>
          </div>

          <div className="whitespace-pre-wrap font-sans text-gray-300">
            {post.content}
          </div>
        </div>

        {/* Tags Footer */}
        <div className="pt-6 border-t border-purple-500/20 flex flex-wrap gap-2">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs px-3 py-1 rounded-full bg-purple-900/40 text-purple-300 border border-purple-500/30 font-mono"
            >
              #{tag}
            </span>
          ))}
        </div>
      </article>

    </div>
  );
}
