"use client";

import React from "react";
import { useApp } from "@/lib/store";
import { useRouter } from "next/navigation";
import { Terminal, Shield, Sparkles, LogIn } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";

export default function AuthPage() {
  const { user, mockLogin, loginWithFirebase, logout } = useApp();
  const router = useRouter();

  const handleGoogleAuth = async () => {
    await loginWithFirebase("google");
    router.push("/dashboard");
  };

  const handleGithubAuth = async () => {
    await loginWithFirebase("github");
    router.push("/dashboard");
  };

  const handleMockAuth = (provider: "google" | "github") => {
    mockLogin(provider);
    router.push("/dashboard");
  };

  return (
    <div className="py-16 relative z-10 max-w-md mx-auto px-4 space-y-6">
      
      <div className="p-8 rounded-3xl glass-panel border border-purple-500/40 glow-purple space-y-6 text-center">
        
        {/* Logo Header */}
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-pink-500 p-[1px] glow-purple mx-auto">
          <div className="w-full h-full bg-[#0d0a1a] rounded-[15px] flex items-center justify-center">
            <Terminal className="w-6 h-6 text-purple-400" />
          </div>
        </div>

        <div>
          <h1 className="text-2xl font-extrabold text-white tracking-tight">
            Learn With Shiyan Authentication
          </h1>
          <p className="text-gray-400 text-xs mt-1">
            Sign in to save your AI roadmap progress, bookmarks, and streak statistics.
          </p>
        </div>

        {user ? (
          <div className="p-4 rounded-2xl bg-purple-950/60 border border-purple-500/30 space-y-3">
            <div className="flex items-center gap-3">
              {user.photoURL ? (
                <img src={user.photoURL} alt="User Avatar" className="w-10 h-10 rounded-full border border-purple-400 object-cover" />
              ) : (
                <div className="w-10 h-10 rounded-full bg-purple-600 flex items-center justify-center text-white font-bold">
                  {user.displayName?.[0] || "U"}
                </div>
              )}
              <div className="text-left min-w-0">
                <p className="text-white text-xs font-bold truncate">{user.displayName || "Learner"}</p>
                <p className="text-gray-400 text-[11px] font-mono truncate">{user.email}</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-2">
              <button
                onClick={() => router.push("/dashboard")}
                className="py-2.5 rounded-xl btn-cyber-primary text-xs font-semibold"
              >
                Go to Dashboard
              </button>
              <button
                onClick={logout}
                className="py-2.5 rounded-xl bg-rose-500/20 text-rose-300 border border-rose-500/30 hover:bg-rose-500/30 text-xs font-semibold"
              >
                Log Out
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            
            {/* Google Auth Button */}
            <button
              onClick={handleGoogleAuth}
              className="w-full py-3 rounded-xl bg-white text-gray-900 font-semibold text-xs flex items-center justify-center gap-2.5 hover:bg-gray-100 transition-colors shadow-lg"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
              </svg>
              <span>Continue with Google</span>
            </button>

            {/* GitHub Auth Button */}
            <button
              onClick={handleGithubAuth}
              className="w-full py-3 rounded-xl bg-[#1e1b2e] border border-purple-500/40 text-white font-semibold text-xs flex items-center justify-center gap-2.5 hover:bg-purple-900/40 transition-colors"
            >
              <GithubIcon className="w-4 h-4 text-white" />
              <span>Continue with GitHub</span>
            </button>

            <div className="relative py-2">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-purple-500/20" />
              </div>
              <div className="relative flex justify-center text-[10px] font-mono uppercase">
                <span className="bg-[#0b0816] px-2 text-gray-500">Instant Demo Login</span>
              </div>
            </div>

            {/* Quick Demo Buttons */}
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleMockAuth("google")}
                className="py-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold hover:bg-purple-900/60 transition-colors"
              >
                Demo Google
              </button>
              <button
                onClick={() => handleMockAuth("github")}
                className="py-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-300 text-xs font-semibold hover:bg-purple-900/60 transition-colors"
              >
                Demo GitHub
              </button>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
