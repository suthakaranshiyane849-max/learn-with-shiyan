"use client";

import React, { useState, useEffect } from "react";
import { MOTIVATIONAL_QUOTES } from "@/lib/data";
import { Quote, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export const MotivationalQuoteSlider: React.FC = () => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % MOTIVATIONAL_QUOTES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = MOTIVATIONAL_QUOTES[index];

  return (
    <section className="py-12 relative z-10">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <div className="p-8 rounded-3xl glass-panel border border-purple-500/30 glow-purple relative overflow-hidden">
          
          <Quote className="w-10 h-10 text-purple-500/30 mx-auto mb-4" />

          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              <p className="text-xl sm:text-2xl font-semibold text-white tracking-tight leading-relaxed italic">
                "{current.quote}"
              </p>
              <div className="flex items-center justify-center gap-2 text-purple-300 font-mono text-xs">
                <Sparkles className="w-3.5 h-3.5" />
                <span>— {current.author}</span>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Dots Indicator */}
          <div className="flex items-center justify-center gap-2 mt-6">
            {MOTIVATIONAL_QUOTES.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                className={`h-2 rounded-full transition-all ${
                  i === index ? "w-6 bg-purple-400" : "w-2 bg-purple-900/60"
                }`}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};
