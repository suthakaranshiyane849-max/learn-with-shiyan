"use client";

import React, { useState } from "react";
import { Send, Mail, MessageSquare, MapPin, Sparkles, CheckCircle2 } from "lucide-react";
import { useApp } from "@/lib/store";

export default function ContactPage() {
  const { addToast } = useApp();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    addToast("Message sent! Shiyan will respond within 24 hours.", "success");
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  return (
    <div className="py-12 relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
      
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/80 border border-purple-500/40 text-purple-300 text-xs font-mono">
          <Mail className="w-3.5 h-3.5" />
          <span>CONNECT WITH US</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Get in Touch
        </h1>
        <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
          Have questions about the AI Roadmap, custom corporate GenAI bootcamps, or enterprise consultancy? Drop us a message below.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Contact Information */}
        <div className="lg:col-span-5 p-8 rounded-3xl glass-panel border border-purple-500/40 space-y-6">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-purple-400" />
            Contact Channels
          </h2>

          <div className="space-y-4 text-xs text-gray-300">
            <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-950/40 border border-purple-500/20">
              <Mail className="w-5 h-5 text-purple-400 shrink-0" />
              <div>
                <p className="text-white font-bold">Direct Email</p>
                <p className="text-purple-300 font-mono">shiyan@learnwithshiyan.ai</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-950/40 border border-purple-500/20">
              <MessageSquare className="w-5 h-5 text-pink-400 shrink-0" />
              <div>
                <p className="text-white font-bold">Discord Community</p>
                <p className="text-purple-300 font-mono">discord.gg/learnwithshiyan</p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-purple-950/40 border border-purple-500/20">
              <MapPin className="w-5 h-5 text-cyan-400 shrink-0" />
              <div>
                <p className="text-white font-bold">Headquarters</p>
                <p className="text-purple-300 font-mono">Global Virtual Academy (EST / UTC)</p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-purple-900/20 border border-purple-500/30 text-xs text-purple-200">
            <p className="font-bold text-white mb-1">Response Time Guarantee:</p>
            <p className="text-gray-300">We aim to reply to all student inquiries within 12–24 business hours.</p>
          </div>
        </div>

        {/* Form Container */}
        <div className="lg:col-span-7 p-8 rounded-3xl glass-panel border border-purple-500/40 space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-300">Your Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="Alex Rivera"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-mono text-gray-300">Email Address *</label>
                <input
                  type="email"
                  required
                  placeholder="alex@shiyan.ai"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-gray-300">Subject</label>
              <input
                type="text"
                placeholder="Question about AI Agent Masterclass / Consultancy..."
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-mono text-gray-300">Message *</label>
              <textarea
                required
                rows={5}
                placeholder="Write your message or inquiry here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-purple-950/40 border border-purple-500/30 text-white text-xs placeholder:text-gray-500 focus:outline-none focus:border-purple-400"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl btn-cyber-primary text-xs font-bold flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" />
              <span>Send Message</span>
            </button>
          </form>
        </div>

      </div>

    </div>
  );
}
