"use client";

import React from "react";
import Link from "next/link";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import { WORLDS, LEVELS } from "@/data/levels";
import RobotMascot from "@/components/RobotMascot";
import {
  Sparkles,
  Trophy,
  Flame,
  Star,
  Lock,
  Play,
  CheckCircle2,
  Award,
  Zap,
  ArrowRight,
  BookOpen,
  ChevronRight,
} from "lucide-react";

export default function DashboardPage() {
  const { user, points, streak, unlockedLevels, completedLevels, badges, currentAvatar } =
    useGame();

  const totalStars = Object.values(completedLevels).reduce(
    (acc, curr) => acc + (curr.stars || 0),
    0
  );

  return (
    <div className="py-8 px-4 sm:px-8 max-w-7xl mx-auto w-full space-y-10">
      {/* WELCOME BANNER */}
      <div className="cartoon-card p-6 sm:p-8 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white flex flex-col md:flex-row items-center justify-between gap-6 border-4 border-blue-400">
        <div className="flex items-center gap-5">
          <div
            className={`w-20 h-20 rounded-3xl bg-gradient-to-tr ${currentAvatar.bg} flex items-center justify-center text-4xl shadow-cartoon border-2 border-white/40`}
          >
            {currentAvatar.icon}
          </div>
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <h1 className="text-2xl sm:text-3xl font-black">{user.name}</h1>
              <span className="px-2.5 py-0.5 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider backdrop-blur-sm">
                {user.grade}
              </span>
            </div>
            <p className="text-blue-100 text-sm font-medium">
              Rank: <span className="font-extrabold text-amber-300">{currentAvatar.title}</span> • Ready to conquer today&apos;s coding challenges!
            </p>
          </div>
        </div>

        {/* Quick stat counters */}
        <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20">
          <div className="text-center px-3">
            <div className="flex items-center justify-center gap-1 text-amber-300 font-black text-xl">
              <Sparkles className="w-4 h-4" />
              <span>{points}</span>
            </div>
            <div className="text-[11px] font-bold text-blue-200 uppercase">Points</div>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center px-3">
            <div className="flex items-center justify-center gap-1 text-rose-300 font-black text-xl">
              <Flame className="w-4 h-4 fill-rose-400" />
              <span>{streak}</span>
            </div>
            <div className="text-[11px] font-bold text-blue-200 uppercase">Streak</div>
          </div>
          <div className="w-px h-8 bg-white/20" />
          <div className="text-center px-3">
            <div className="flex items-center justify-center gap-1 text-yellow-300 font-black text-xl">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span>{totalStars}/{LEVELS.length * 3}</span>
            </div>
            <div className="text-[11px] font-bold text-blue-200 uppercase">Stars</div>
          </div>
        </div>
      </div>

      {/* DAILY CHALLENGE & MASCOT DIALOGUE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 cartoon-card p-6 bg-amber-50/70 border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-200 text-amber-900 font-extrabold text-xs">
              <Zap className="w-3.5 h-3.5 text-amber-700 fill-amber-700" />
              <span>Daily Logic Quest</span>
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">
              Complete Stage 1-3 in 5 moves!
            </h3>
            <p className="text-slate-600 text-sm font-medium">
              Cross the river stepping stones in a straight sequence to earn bonus points!
            </p>
          </div>
          <Link
            href="/puzzles/3"
            onClick={() => sounds.click()}
            className="btn-3d btn-amber px-6 py-3 font-extrabold text-sm text-slate-900 flex items-center gap-2 whitespace-nowrap self-start sm:self-center"
          >
            <span>Accept Quest</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="lg:col-span-4 cartoon-card p-6 flex items-center bg-white">
          <RobotMascot
            mood="happy"
            message="Every world now features 5 exciting stages! Master all 5 to claim official world diplomas!"
          />
        </div>
      </div>

      {/* WORLD LEVELS MAP */}
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
              Adventure World Map
            </h2>
            <p className="text-slate-500 font-medium text-sm">
              Progression path: Master all 5 stages in each world to unlock the next territory.
            </p>
          </div>
          <Link
            href="/certificates"
            onClick={() => sounds.click()}
            className="btn-3d btn-purple px-4 py-2 text-xs font-bold flex items-center gap-1.5"
          >
            <Award className="w-4 h-4" />
            <span>My Certificates</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {WORLDS.map((world) => {
            const worldLevels = LEVELS.filter((lvl) => lvl.worldId === world.id);
            const isBoss = world.id === 5;
            const completedCount = worldLevels.filter((lvl) => !!completedLevels[lvl.id]).length;
            const isWorldCompleted = completedCount === worldLevels.length;
            const isWorldUnlocked =
              world.id === 1 ||
              worldLevels.some((lvl) => unlockedLevels.includes(lvl.id)) ||
              unlockedLevels.includes(worldLevels[0]?.id);
            const worldStars = worldLevels.reduce(
              (acc, lvl) => acc + (completedLevels[lvl.id]?.stars || 0),
              0
            );
            const nextUncompletedStage =
              worldLevels.find(
                (lvl) => unlockedLevels.includes(lvl.id) && !completedLevels[lvl.id]
              ) ||
              worldLevels.find((lvl) => unlockedLevels.includes(lvl.id)) ||
              worldLevels[0];

            return (
              <div
                key={world.id}
                className={`cartoon-card p-6 flex flex-col justify-between transition-all relative overflow-hidden ${
                  !isWorldUnlocked
                    ? "opacity-65 bg-slate-100 border-slate-300"
                    : isBoss
                    ? "border-purple-400 bg-gradient-to-b from-white to-purple-50 hover:border-purple-500 shadow-cartoon"
                    : "hover:border-blue-400 hover:shadow-cartoon-lg bg-white"
                }`}
              >
                <div>
                  {/* Top World Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-black px-3 py-1 rounded-full ${
                          isBoss
                            ? "bg-purple-100 text-purple-700 border border-purple-300"
                            : "bg-blue-100 text-blue-700 border border-blue-200"
                        }`}
                      >
                        World {world.id}
                      </span>
                      <span className="text-xs font-bold text-slate-500">
                        {completedCount}/5 Stages
                      </span>
                    </div>

                    {isWorldCompleted ? (
                      <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 px-2.5 py-1 rounded-full text-xs font-black text-amber-700">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />
                        <span>★ {worldStars}/15</span>
                      </div>
                    ) : isWorldUnlocked ? (
                      <div className="flex items-center gap-1 text-xs font-bold text-blue-600 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                        <span>{worldStars}/15 Stars</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-1 text-xs font-bold text-slate-400">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Locked</span>
                      </div>
                    )}
                  </div>

                  {/* World Info */}
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-3xl p-1.5 rounded-2xl bg-slate-100 border border-slate-200 shadow-sm">
                        {world.icon}
                      </span>
                      <div>
                        <h3 className="text-xl font-black text-slate-800 leading-tight">
                          {world.name}
                        </h3>
                        <p className="text-[11px] font-bold text-blue-600 uppercase tracking-wide">
                          Concept: {world.concept}
                        </p>
                      </div>
                    </div>

                    <p className="text-slate-500 text-xs font-medium line-clamp-2">
                      {world.description}
                    </p>
                  </div>

                  {/* 5 STAGES SELECTOR PATH */}
                  <div className="my-4 p-3 bg-slate-50/90 rounded-2xl border border-slate-200/90 space-y-2.5">
                    <div className="flex items-center justify-between text-[11px] font-black uppercase text-slate-500 tracking-wider">
                      <div className="flex items-center gap-1.5">
                        <span>5 World Stages</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded-md bg-amber-100 text-amber-800 font-extrabold normal-case">
                          Escalating Difficulty
                        </span>
                      </div>
                      <span className="text-blue-600 font-extrabold">{completedCount} of 5 Done</span>
                    </div>

                    <div className="grid grid-cols-5 gap-1.5">
                      {worldLevels.map((stageLvl) => {
                        const isStageUnlocked = unlockedLevels.includes(stageLvl.id);
                        const stageComp = completedLevels[stageLvl.id];

                        return (
                          <Link
                            key={stageLvl.id}
                            href={isStageUnlocked ? `/puzzles/${stageLvl.id}` : "#"}
                            onClick={(e) => {
                              if (!isStageUnlocked) {
                                e.preventDefault();
                              } else {
                                sounds.click();
                              }
                            }}
                            title={`Stage ${stageLvl.stageCode}: ${stageLvl.title} • Difficulty: ${stageLvl.difficulty} (Level ${stageLvl.difficultyLevel}/5)${
                              stageComp
                                ? ` (${stageComp.stars}★)`
                                : isStageUnlocked
                                ? " (Click to Play)"
                                : " (Locked)"
                            }`}
                            className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all text-center relative group ${
                              !isStageUnlocked
                                ? "bg-slate-200/70 text-slate-400 cursor-not-allowed border border-slate-300"
                                : stageComp
                                ? "bg-amber-50 text-amber-900 border-2 border-amber-300 hover:bg-amber-100 hover:scale-105 shadow-sm"
                                : "bg-white text-blue-700 border-2 border-blue-400 hover:bg-blue-50 hover:scale-105 shadow-sm ring-2 ring-blue-400/30"
                            }`}
                          >
                            <span className="text-[10px] font-black uppercase flex items-center gap-0.5">
                              <span>{stageLvl.stage}</span>
                            </span>

                            {/* Status Icon */}
                            <span className="text-[9px] font-bold h-3.5 flex items-center justify-center my-0.5">
                              {stageComp ? (
                                <span className="text-amber-500 font-black text-[10px]">
                                  {"★".repeat(stageComp.stars || 1)}
                                </span>
                              ) : isStageUnlocked ? (
                                <Play className="w-2.5 h-2.5 fill-blue-600 text-blue-600" />
                              ) : (
                                <Lock className="w-2.5 h-2.5 text-slate-400" />
                              )}
                            </span>

                            {/* Difficulty Pips (1 to 5 dots) */}
                            <div className="flex items-center gap-0.5 mt-0.5" title={`Difficulty: ${stageLvl.difficulty}`}>
                              {[1, 2, 3, 4, 5].map((pip) => (
                                <span
                                  key={pip}
                                  className={`w-1 h-1 rounded-full ${
                                    pip <= stageLvl.difficultyLevel
                                      ? stageLvl.difficultyLevel >= 5
                                        ? "bg-rose-500"
                                        : stageLvl.difficultyLevel >= 4
                                        ? "bg-orange-500"
                                        : stageLvl.difficultyLevel >= 3
                                        ? "bg-amber-500"
                                        : "bg-emerald-500"
                                      : "bg-slate-200"
                                  }`}
                                />
                              ))}
                            </div>
                          </Link>
                        );
                      })}
                    </div>

                    {/* Difficulty Progression Ramp */}
                    <div className="flex items-center justify-between text-[10px] font-bold text-slate-500 pt-1.5 px-0.5 border-t border-slate-200/60">
                      <span className="flex items-center gap-1 text-emerald-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                        Stage 1: {worldLevels[0]?.difficulty}
                      </span>
                      <span className="text-slate-400 font-normal">Escalating Difficulty ➔</span>
                      <span className="flex items-center gap-1 text-rose-700">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                        Stage 5: {worldLevels[4]?.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* World Action button */}
                <div className="pt-2">
                  {isWorldUnlocked ? (
                    <Link
                      href={`/puzzles/${nextUncompletedStage.id}`}
                      onClick={() => sounds.click()}
                      className={`btn-3d w-full py-3 text-center font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 ${
                        isBoss ? "btn-purple" : "btn-blue"
                      }`}
                    >
                      <Play className="w-4 h-4 fill-white" />
                      <span>
                        {isWorldCompleted
                          ? "Replay World (All 5 Done)"
                          : `Play Stage ${nextUncompletedStage.stageCode}: ${nextUncompletedStage.title}`}
                      </span>
                    </Link>
                  ) : (
                    <button
                      disabled
                      className="w-full py-3 rounded-2xl bg-slate-200 text-slate-400 font-extrabold text-xs sm:text-sm flex items-center justify-center gap-2 cursor-not-allowed border-2 border-slate-300"
                    >
                      <Lock className="w-4 h-4" />
                      <span>Complete World {world.id - 1} First</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
