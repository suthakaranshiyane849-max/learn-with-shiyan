"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/store";
import { 
  Sparkles, 
  Map, 
  BookOpen, 
  FolderGit2, 
  FileText, 
  Bookmark, 
  User as UserIcon, 
  ShieldCheck, 
  Menu, 
  X, 
  Terminal,
  Flame,
  LogOut,
  ChevronRight,
  LogIn
} from "lucide-react";

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { user, isAdmin, logout, dailyStreak } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  // Core navigation links
  const baseNavLinks = [
    { name: "Home", href: "/", icon: Sparkles },
    { name: "AI Roadmap", href: "/roadmap", icon: Map },
    { name: "Courses", href: "/courses", icon: BookOpen },
    { name: "Projects", href: "/projects", icon: FolderGit2 },
    { name: "Blog", href: "/blog", icon: FileText },
    { name: "Resources", href: "/resources", icon: Bookmark },
    { name: "About", href: "/about", icon: Terminal },
    { name: "Contact", href: "/contact", icon: ChevronRight },
  ];

  // Dynamic Auth links: only show Dashboard & Admin when logged in
  const authNavLinks = user
    ? [
        { name: "Dashboard", href: "/dashboard", icon: UserIcon },
        ...(isAdmin ? [{ name: "Admin Panel", href: "/admin", icon: ShieldCheck }] : [])
      ]
    : [];

  const navLinks = [...baseNavLinks, ...authNavLinks];

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-purple-500/20 bg-[#07050e]/85 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3 group">
          <div className="relative w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-pink-500 p-[1px] glow-purple transition-transform group-hover:scale-105">
            <div className="w-full h-full bg-[#0d0a1a] rounded-[11px] flex items-center justify-center">
              <Terminal className="w-5 h-5 text-purple-400 group-hover:text-pink-400 transition-colors" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-bold text-xl tracking-tight text-white group-hover:text-purple-300 transition-colors">
                Learn With Shiyan
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-purple-500/20 text-purple-300 border border-purple-500/30 rounded">
                AI DEV
              </span>
            </div>
            <p className="text-[11px] text-purple-400/70 -mt-1 font-mono">Generative AI Academy</p>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center gap-1.5 ${
                  isActive
                    ? "bg-purple-600/20 text-purple-300 border border-purple-500/30 shadow-[0_0_15px_rgba(139,92,246,0.2)]"
                    : "text-gray-300 hover:text-white hover:bg-purple-950/30"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Side Actions */}
        <div className="hidden sm:flex items-center gap-3">
          
          {/* Daily Streak Counter */}
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold" title="Daily Streak">
            <Flame className="w-4 h-4 text-amber-400 fill-amber-400 animate-pulse" />
            <span>{dailyStreak} Day Streak</span>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <Link
                href="/dashboard"
                className="px-3.5 py-2 rounded-xl text-xs font-semibold btn-cyber-secondary flex items-center gap-1.5"
              >
                <UserIcon className="w-3.5 h-3.5 text-purple-300" />
                <span>Dashboard</span>
              </Link>

              {isAdmin && (
                <Link
                  href="/admin"
                  className="px-3.5 py-2 rounded-xl text-xs font-semibold bg-purple-900/40 text-purple-200 border border-purple-500/40 hover:bg-purple-800/50 transition-all flex items-center gap-1.5"
                  title="Admin Control Center"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-purple-400" />
                  <span>Admin</span>
                </Link>
              )}

              <button
                onClick={logout}
                className="p-2 rounded-xl text-gray-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors"
                title="Log out"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <Link
              href="/auth"
              className="px-4 py-2 rounded-xl text-xs font-semibold btn-cyber-primary flex items-center gap-1.5"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span>Sign In</span>
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2.5 rounded-xl bg-purple-950/40 border border-purple-500/20 text-gray-300 hover:text-white"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileOpen && (
        <div className="lg:hidden glass-panel border-b border-purple-500/30 px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                pathname === link.href
                  ? "bg-purple-600/30 text-purple-200 border border-purple-500/40"
                  : "text-gray-300 hover:bg-purple-950/40 hover:text-white"
              }`}
            >
              <link.icon className="w-4 h-4 text-purple-400" />
              {link.name}
            </Link>
          ))}

          <div className="pt-4 border-t border-purple-500/20 flex flex-col gap-2">
            <div className="flex items-center justify-between px-4 py-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs">
              <span className="flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400" />
                Streak Status
              </span>
              <span className="font-bold">{dailyStreak} Days Active</span>
            </div>

            {user ? (
              <div className="grid grid-cols-2 gap-2">
                <Link
                  href="/dashboard"
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-center rounded-xl text-xs font-semibold btn-cyber-secondary"
                >
                  Dashboard
                </Link>
                {isAdmin && (
                  <Link
                    href="/admin"
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 text-center rounded-xl text-xs font-semibold bg-purple-900/50 text-purple-200 border border-purple-500/40"
                  >
                    Admin Panel
                  </Link>
                )}
              </div>
            ) : (
              <Link
                href="/auth"
                onClick={() => setMobileOpen(false)}
                className="w-full py-3 text-center rounded-xl text-sm font-semibold btn-cyber-primary"
              >
                Sign In / Register
              </Link>
            )}
          </div>
        </div>
      )}
    </header>
  );
};
