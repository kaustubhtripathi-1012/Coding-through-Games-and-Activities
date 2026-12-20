"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useGame } from "@/context/GameContext";
import { WORLDS, LEVELS } from "@/data/levels";
import { sounds } from "@/utils/soundEffects";
import {
  Award,
  Printer,
  Share2,
  CheckCircle2,
  Lock,
  Sparkles,
  ArrowLeft,
  Star,
} from "lucide-react";

export default function CertificatesPage() {
  const { user, completedLevels, unlockedLevels } = useGame();
  const [selectedWorldId, setSelectedWorldId] = useState(1);

  const selectedWorld = WORLDS.find((w) => w.id === selectedWorldId) || WORLDS[0];
  const worldLevels = LEVELS.filter((l) => l.worldId === selectedWorldId);
  const completedStagesCount = worldLevels.filter((lvl) => !!completedLevels[lvl.id]).length;
  
  // Completed if all 5 stages are done, or if the 5th stage of this world is completed
  const isCompleted =
    completedStagesCount === worldLevels.length ||
    !!completedLevels[worldLevels[worldLevels.length - 1]?.id];

  const handlePrint = () => {
    sounds.click();
    window.print();
  };

  return (
    <div className="py-8 px-4 sm:px-8 max-w-6xl mx-auto w-full space-y-8">
      {/* HEADER (Hidden during printing) */}
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-4 cartoon-card p-6 bg-white">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            onClick={() => sounds.click()}
            className="btn-3d btn-gray p-2.5 rounded-xl text-slate-700 flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-500" />
              <span>Official Completion Certificates</span>
            </h1>
            <p className="text-slate-500 text-xs font-medium">
              Print or save verified credentials for mastering all 5 stages in each adventure world.
            </p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          disabled={!isCompleted}
          className="btn-3d btn-blue px-6 py-3 font-extrabold text-sm text-white flex items-center justify-center gap-2 shadow-cartoon disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* WORLD SELECTOR TABS (Hidden during printing) */}
      <div className="no-print flex flex-wrap gap-2.5 justify-center">
        {WORLDS.map((w) => {
          const wLevels = LEVELS.filter((lvl) => lvl.worldId === w.id);
          const wCompCount = wLevels.filter((lvl) => !!completedLevels[lvl.id]).length;
          const comp = wCompCount === wLevels.length || !!completedLevels[wLevels[wLevels.length - 1]?.id];
          const isSelected = selectedWorldId === w.id;

          return (
            <button
              key={w.id}
              onClick={() => {
                sounds.click();
                setSelectedWorldId(w.id);
              }}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all ${
                isSelected
                  ? "bg-blue-600 text-white shadow-cartoon-sm scale-105"
                  : comp
                  ? "bg-white text-slate-700 border border-slate-200 hover:border-blue-300"
                  : "bg-slate-100 text-slate-400 border border-slate-200"
              }`}
            >
              <span>{w.icon}</span>
              <span>World {w.id}: {w.name}</span>
              {comp ? (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              ) : (
                <span className="text-[10px] opacity-75">({wCompCount}/5)</span>
              )}
            </button>
          );
        })}
      </div>

      {/* CERTIFICATE DISPLAY */}
      <div className="flex justify-center">
        <div className="certificate-print-area max-w-4xl w-full bg-white border-[10px] border-double border-amber-600/60 rounded-3xl p-8 sm:p-14 shadow-2xl relative overflow-hidden text-center space-y-6">
          {/* Subtle background certificate watermark */}
          <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none text-[300px]">
            {selectedWorld.icon || "🤖"}
          </div>

          {/* Top Header Seal & Ribbon */}
          <div className="flex flex-col items-center space-y-2">
            <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-400 via-yellow-300 to-amber-500 border-4 border-amber-600 flex items-center justify-center text-4xl shadow-md">
              🏅
            </div>
            <div className="text-amber-800 font-extrabold text-xs tracking-[0.25em] uppercase">
              CodeQuest Academy of Computer Science
            </div>
          </div>

          {/* Title */}
          <div className="space-y-1">
            <h2 className="text-3xl sm:text-5xl font-black text-slate-900 tracking-tight font-serif uppercase">
              Certificate of Achievement
            </h2>
            <div className="w-48 h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent mx-auto mt-2" />
          </div>

          {/* Student Name */}
          <div className="space-y-2 py-4">
            <p className="text-xs uppercase font-extrabold text-slate-500 tracking-widest">
              This is proudly presented to
            </p>
            <div className="text-3xl sm:text-5xl font-black text-blue-700 underline decoration-amber-400 decoration-2 underline-offset-8">
              {user.name}
            </div>
            <p className="text-xs font-bold text-slate-400 uppercase pt-2">
              {user.grade} Student
            </p>
          </div>

          {/* Accomplishment Details */}
          <div className="max-w-2xl mx-auto text-slate-600 text-sm sm:text-base font-medium leading-relaxed">
            For outstanding problem solving and successfully completing all 5 stages of{" "}
            <span className="font-extrabold text-slate-900">{selectedWorld.fullName}</span>.
            Demonstrated mastery in foundational computer science concepts including{" "}
            <span className="font-extrabold text-blue-600">{selectedWorld.concept}</span>{" "}
            and algorithmic navigation across 5 progressive levels.
          </div>

          {/* Seal / Footer Credentials */}
          <div className="pt-8 border-t border-slate-200 grid grid-cols-3 items-center gap-4 text-left">
            <div>
              <div className="font-serif italic text-slate-700 text-sm sm:text-base">
                Bit the Bot
              </div>
              <div className="w-32 h-0.5 bg-slate-300 my-1" />
              <div className="text-[10px] font-extrabold text-slate-400 uppercase">
                Chief Logic Officer
              </div>
            </div>

            <div className="text-center">
              <div className="inline-flex flex-col items-center">
                <div className="text-xl">⭐</div>
                <div className="text-[10px] font-mono font-bold text-slate-500 uppercase">
                  VERIFIED CERTIFICATE
                </div>
                <div className="text-[9px] font-mono text-slate-400">
                  ID: CQ-W{selectedWorld.id}-{Math.abs(user.name.split("").reduce((a, b) => (a << 5) - a + b.charCodeAt(0), 0)).toString(16).toUpperCase()}
                </div>
              </div>
            </div>

            <div className="text-right">
              <div className="font-sans font-bold text-slate-700 text-xs sm:text-sm">
                {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
              </div>
              <div className="w-32 h-0.5 bg-slate-300 my-1 ml-auto" />
              <div className="text-[10px] font-extrabold text-slate-400 uppercase">
                Date Completed
              </div>
            </div>
          </div>
        </div>
      </div>

      {!isCompleted && (
        <div className="no-print p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-center text-xs font-bold text-amber-800">
          ⚠️ You have completed {completedStagesCount} of 5 stages in {selectedWorld.name}! Complete all 5 stages to officially unlock this verified certificate.
        </div>
      )}
    </div>
  );
}
