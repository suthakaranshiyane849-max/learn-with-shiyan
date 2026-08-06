"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { StatsGrid } from "@/components/home/StatsGrid";
import { TodayFocusChecklist } from "@/components/home/TodayFocusChecklist";
import { RoadmapTimelinePreview } from "@/components/home/RoadmapTimelinePreview";
import { FeaturedNotes } from "@/components/home/FeaturedNotes";
import { AIToolsSection } from "@/components/home/AIToolsSection";
import { ProjectsSection } from "@/components/home/ProjectsSection";
import { CommunitySection } from "@/components/home/CommunitySection";
import { MotivationalQuoteSlider } from "@/components/home/MotivationalQuoteSlider";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <HeroSection />
      <StatsGrid />
      <TodayFocusChecklist />
      <RoadmapTimelinePreview />
      <FeaturedNotes />
      <AIToolsSection />
      <ProjectsSection />
      <CommunitySection />
      <MotivationalQuoteSlider />
    </div>
  );
}
