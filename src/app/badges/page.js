"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import { LEVELS } from "@/data/levels";
import RobotMascot from "@/components/RobotMascot";
import {
  Award,
  Lock,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Flame,
  Star,
  Trophy,
  Compass,
  Repeat,
  Gem,
  Crown,
  ShieldCheck,
} from "lucide-react";

const ALL_AVAILABLE_BADGES = [
  {
    id: "first_login",
    name: "First Login",
    icon: "🚀",
    category: "Special",
    description: "Began the coding adventure by joining CodeQuest.",
    requirement: "Sign up and log in for the first time.",
    worldId: null,
  },
  {
    id: "badge_world_1",
    name: "Pathfinder Medal",
    icon: "⭐",
    category: "World Quest",
    description: "Mastered sequencing and straight-line instructions across all 5 meadow stages.",
    requirement: "Complete all 5 stages of World 1: Logic Meadows.",
    worldId: 1,
    levelIds: [1, 2, 3, 4, 5],
  },
  {
    id: "badge_world_2",
    name: "Navigator Compass",
    icon: "🧭",
    category: "World Quest",
    description: "Mastered rotational turns and obstacle evasion across all 5 gearshift stages.",
    requirement: "Complete all 5 stages of World 2: Gearshift Grove.",
    worldId: 2,
    levelIds: [6, 7, 8, 9, 10],
  },
  {
    id: "badge_world_3",
    name: "Infinite Loop Ring",
    icon: "♾️",
    category: "World Quest",
    description: "Harnessed the power of repetition loops across all 5 canyon stages.",
    requirement: "Complete all 5 stages of World 3: Circuit Canyon.",
    worldId: 3,
    levelIds: [11, 12, 13, 14, 15],
  },
  {
    id: "badge_world_4",
    name: "Crystal Master",
    icon: "💎",
    category: "World Quest",
    description: "Solved the labyrinths and gathered radiant crystals across all 5 cavern stages.",
    requirement: "Complete all 5 stages of World 4: Crystal Cavern.",
    worldId: 4,
    levelIds: [16, 17, 18, 19, 20],
  },
  {
    id: "badge_world_5",
    name: "Cyber Champion Trophy",
    icon: "👑",
    category: "World Quest",
    description: "Overcame the Giga-Bot glitch and restored the core mainframe across all 5 cyber stages!",
    requirement: "Defeat Boss Stage 5-5 and complete World 5: Cyber Core.",
    worldId: 5,
    levelIds: [21, 22, 23, 24, 25],
  },
  {
    id: "badge_streak_3",
    name: "Dedicated Learner",
    icon: "🔥",
    category: "Consistency",
    description: "Maintained a consistent 3-day daily learning streak.",
    requirement: "Keep a daily streak of 3 days or more.",
    worldId: null,
  },
  {
    id: "badge_stars_10",
    name: "Starlight Collector",
    icon: "✨",
    category: "Mastery",
    description: "Earned 10 or more stars by writing clean code.",
    requirement: "Accumulate at least 10 stars across all stages.",
    worldId: null,
  },
  {
    id: "badge_stars_25",
    name: "Constellation Seeker",
    icon: "🌠",
    category: "Mastery",
    description: "Earned 25 or more stars across the coding worlds.",
    requirement: "Accumulate at least 25 stars across all stages.",
    worldId: null,
  },
  {
    id: "badge_points_500",
    name: "Logic Veteran",
    icon: "⚡",
    category: "Achievement",
    description: "Gathered over 500 total coding energy points.",
    requirement: "Reach 500 or more points.",
    worldId: null,
  },
];

export default function BadgesGalleryPage() {
  const { badges, completedLevels, streak, points, unlockedLevels } = useGame();
  const [activeFilter, setActiveFilter] = useState("all");

  const totalStars = Object.values(completedLevels).reduce(
    (acc, curr) => acc + (curr.stars || 0),
    0
  );

  // Determine unlocked state for each badge
  const badgeStatuses = ALL_AVAILABLE_BADGES.map((b) => {
    let unlocked = false;

    // Check directly in context badges
    if (badges.some((earned) => earned.id === b.id)) {
      unlocked = true;
    } else if (b.id === "first_login") {
      unlocked = true;
    } else if (b.id === "badge_streak_3" && streak >= 3) {
      unlocked = true;
    } else if (b.id === "badge_stars_10" && totalStars >= 10) {
      unlocked = true;
    } else if (b.id === "badge_stars_25" && totalStars >= 25) {
      unlocked = true;
    } else if (b.id === "badge_points_500" && points >= 500) {
      unlocked = true;
    } else if (b.worldId) {
      // Check if world finale or any levels are completed
      const finaleLevelId = b.levelIds[b.levelIds.length - 1];
      if (completedLevels[finaleLevelId] || completedLevels[b.worldId]) {
        unlocked = true;
      }
    }

    return {
      ...b,
      unlocked,
    };
  });

  const earnedCount = badgeStatuses.filter((b) => b.unlocked).length;

  const filteredBadges = badgeStatuses.filter((b) => {
    if (activeFilter === "unlocked") return b.unlocked;
    if (activeFilter === "locked") return !b.unlocked;
    return true;
  });

  return (
    <div className="py-8 px-4 sm:px-8 max-w-6xl mx-auto w-full space-y-10">
      {/* HEADER HERO */}
      <div className="cartoon-card p-6 sm:p-8 bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white flex flex-col md:flex-row items-center justify-between gap-6 border-4 border-amber-300">
        <div className="space-y-2 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-amber-100 font-extrabold text-xs uppercase tracking-wider">
            <Award className="w-4 h-4 text-white" />
            <span>Achievement Showcase</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-black">Badge Gallery & Honors</h1>
          <p className="text-amber-100 text-sm font-medium max-w-xl">
            Collect special recognition badges as you complete story levels, maintain coding streaks, and solve puzzles with high efficiency!
          </p>
        </div>

        {/* Badge counter badge */}
        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 text-center">
          <div>
            <div className="text-3xl font-black text-amber-200">
              {earnedCount} / {ALL_AVAILABLE_BADGES.length}
            </div>
            <div className="text-[11px] font-bold text-amber-100 uppercase tracking-wide">
              Badges Unlocked
            </div>
          </div>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex gap-2">
          {[
            { id: "all", label: `All Badges (${ALL_AVAILABLE_BADGES.length})` },
            { id: "unlocked", label: `Unlocked (${earnedCount})` },
            { id: "locked", label: `Locked (${ALL_AVAILABLE_BADGES.length - earnedCount})` },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                sounds.click();
                setActiveFilter(tab.id);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all ${
                activeFilter === tab.id
                  ? "bg-amber-500 text-white shadow-cartoon-sm"
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <Link
          href="/leaderboard"
          onClick={() => sounds.click()}
          className="text-xs font-black text-blue-600 hover:text-blue-700 flex items-center gap-1.5"
        >
          <Trophy className="w-4 h-4" />
          <span>View Top Coders Leaderboard →</span>
        </Link>
      </div>

      {/* BADGES GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBadges.map((badge) => (
          <div
            key={badge.id}
            className={`cartoon-card p-6 flex flex-col justify-between transition-all relative ${
              badge.unlocked
                ? "bg-white border-amber-300 hover:shadow-cartoon-lg"
                : "bg-slate-50/80 border-slate-200 opacity-70"
            }`}
          >
            <div>
              {/* Badge Icon & Category */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full ${
                    badge.unlocked
                      ? "bg-amber-100 text-amber-800"
                      : "bg-slate-200 text-slate-600"
                  }`}
                >
                  {badge.category}
                </span>

                {badge.unlocked ? (
                  <span className="inline-flex items-center gap-1 text-[11px] font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-md">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Unlocked</span>
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-[11px] font-black text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Locked</span>
                  </span>
                )}
              </div>

              {/* Icon & Title */}
              <div className="flex items-center gap-4 mb-3">
                <div
                  className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl shadow-sm border-2 ${
                    badge.unlocked
                      ? "bg-gradient-to-tr from-amber-200 to-amber-100 border-amber-300"
                      : "bg-slate-200 border-slate-300 grayscale"
                  }`}
                >
                  {badge.icon}
                </div>
                <div>
                  <h3 className="font-extrabold text-slate-800 text-base">
                    {badge.name}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium">
                    {badge.description}
                  </p>
                </div>
              </div>

              {/* Requirement Box */}
              <div className="mt-3 p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-600">
                <span className="font-bold text-slate-800">Requirement: </span>
                {badge.requirement}
              </div>
            </div>

            {/* Action Footer */}
            <div className="mt-5 pt-3 border-t border-slate-100 flex items-center justify-between">
              {badge.levelId ? (
                <Link
                  href={`/puzzles/${badge.levelId}`}
                  onClick={() => sounds.click()}
                  className="text-xs font-extrabold text-blue-600 hover:text-blue-700 flex items-center gap-1"
                >
                  <span>{badge.unlocked ? "Replay Level" : "Play Level"}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <span className="text-[11px] font-bold text-slate-400">
                  {badge.unlocked ? "Earned Achievement" : "In Progress"}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
