"use client";

import React, { useState } from "react";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import RobotMascot from "@/components/RobotMascot";
import { Trophy, Medal, Flame, Sparkles, Star, Users } from "lucide-react";

const MOCK_LEADERS = [
  {
    id: "lead-1",
    rank: 1,
    name: "Samantha Dev",
    grade: "Grade 7",
    avatar: "🦊",
    avatarBg: "from-amber-400 to-orange-500",
    points: 1450,
    solved: 5,
    streak: 8,
  },
  {
    id: "lead-2",
    rank: 2,
    name: "Jordan Loop",
    grade: "Grade 6",
    avatar: "🐱",
    avatarBg: "from-purple-400 to-pink-500",
    points: 1220,
    solved: 4,
    streak: 5,
  },
  {
    id: "lead-3",
    rank: 3,
    name: "Leo Algor",
    grade: "Grade 8",
    avatar: "🧑‍🚀",
    avatarBg: "from-cyan-400 to-blue-600",
    points: 1080,
    solved: 4,
    streak: 6,
  },
  {
    id: "lead-4",
    rank: 4,
    name: "Maya Bit",
    grade: "Grade 5",
    avatar: "🧙‍♂️",
    avatarBg: "from-emerald-400 to-teal-600",
    points: 850,
    solved: 3,
    streak: 3,
  },
  {
    id: "lead-5",
    rank: 5,
    name: "Noah Python",
    grade: "Grade 6",
    avatar: "🐆",
    avatarBg: "from-rose-400 to-red-500",
    points: 620,
    solved: 2,
    streak: 4,
  },
];

export default function LeaderboardPage() {
  const { user, points, currentAvatar, completedLevels, streak } = useGame();
  const [filter, setFilter] = useState("all");

  const userSolvedCount = Object.keys(completedLevels).length;

  // Combine user with leaders dynamically
  const userEntry = {
    id: "current-user",
    rank: points >= 1450 ? 1 : points >= 1220 ? 2 : points >= 1080 ? 3 : points >= 850 ? 4 : points >= 620 ? 5 : 6,
    name: `${user.name} (You)`,
    grade: user.grade,
    avatar: currentAvatar.icon,
    avatarBg: currentAvatar.bg,
    points,
    solved: userSolvedCount,
    streak,
    isCurrentUser: true,
  };

  const allLeaders = [...MOCK_LEADERS.filter((l) => l.points > points), userEntry, ...MOCK_LEADERS.filter((l) => l.points <= points)].map((item, idx) => ({
    ...item,
    displayRank: idx + 1,
  }));

  const top3 = allLeaders.slice(0, 3);

  return (
    <div className="py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full space-y-10">
      {/* HEADER */}
      <div className="text-center space-y-3">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs uppercase tracking-wider">
          <Trophy className="w-4 h-4 text-amber-600" />
          <span>Hall of Fame & Top Coders</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-slate-800">
          CodeQuest Leaderboard
        </h1>
        <p className="text-slate-500 font-medium text-sm max-w-lg mx-auto">
          Compete with peers, climb the weekly charts, and demonstrate superior algorithmic thinking!
        </p>
      </div>

      {/* TOP 3 PODIUM */}
      <div className="grid grid-cols-3 gap-3 sm:gap-6 items-end max-w-2xl mx-auto pt-6">
        {/* 2nd Place */}
        {top3[1] && (
          <div className="cartoon-card p-4 sm:p-6 bg-white flex flex-col items-center text-center space-y-2 border-slate-200 order-1">
            <div className="text-2xl">🥈</div>
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${top3[1].avatarBg} flex items-center justify-center text-3xl shadow-sm`}
            >
              {top3[1].avatar}
            </div>
            <div className="font-black text-slate-800 text-sm truncate w-full">
              {top3[1].name}
            </div>
            <div className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {top3[1].points} pts
            </div>
            <div className="h-16 w-full bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-black text-sm">
              2nd
            </div>
          </div>
        )}

        {/* 1st Place */}
        {top3[0] && (
          <div className="cartoon-card p-4 sm:p-6 bg-amber-50 border-amber-300 flex flex-col items-center text-center space-y-2 shadow-cartoon-lg order-2 relative -translate-y-4">
            <div className="absolute -top-4 text-3xl">👑</div>
            <div className="text-2xl mt-1">🥇</div>
            <div
              className={`w-16 h-16 rounded-2xl bg-gradient-to-tr ${top3[0].avatarBg} flex items-center justify-center text-3xl shadow-cartoon border-2 border-amber-400`}
            >
              {top3[0].avatar}
            </div>
            <div className="font-black text-slate-900 text-base truncate w-full">
              {top3[0].name}
            </div>
            <div className="text-xs font-black text-amber-700 bg-amber-200 px-3 py-1 rounded-full">
              {top3[0].points} pts
            </div>
            <div className="h-24 w-full bg-amber-200 rounded-xl flex items-center justify-center text-amber-800 font-black text-lg">
              1st
            </div>
          </div>
        )}

        {/* 3rd Place */}
        {top3[2] && (
          <div className="cartoon-card p-4 sm:p-6 bg-white flex flex-col items-center text-center space-y-2 border-slate-200 order-3">
            <div className="text-2xl">🥉</div>
            <div
              className={`w-14 h-14 rounded-2xl bg-gradient-to-tr ${top3[2].avatarBg} flex items-center justify-center text-3xl shadow-sm`}
            >
              {top3[2].avatar}
            </div>
            <div className="font-black text-slate-800 text-sm truncate w-full">
              {top3[2].name}
            </div>
            <div className="text-xs font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md">
              {top3[2].points} pts
            </div>
            <div className="h-12 w-full bg-slate-100 rounded-xl flex items-center justify-center text-slate-400 font-black text-sm">
              3rd
            </div>
          </div>
        )}
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex justify-center gap-2">
        {["all", "weekly", "grade"].map((f) => (
          <button
            key={f}
            onClick={() => {
              sounds.click();
              setFilter(f);
            }}
            className={`px-4 py-2 rounded-xl text-xs font-extrabold uppercase transition-all ${
              filter === f
                ? "bg-blue-600 text-white shadow-cartoon-sm"
                : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
            }`}
          >
            {f === "all" ? "All Time" : f === "weekly" ? "This Week" : "My Grade"}
          </button>
        ))}
      </div>

      {/* FULL LEADERBOARD TABLE */}
      <div className="cartoon-card bg-white p-4 sm:p-6 overflow-hidden">
        <div className="space-y-2">
          {allLeaders.map((lead) => (
            <div
              key={lead.id}
              className={`flex items-center justify-between p-3.5 rounded-2xl border-2 transition-all ${
                lead.isCurrentUser
                  ? "bg-blue-50 border-blue-400 ring-2 ring-blue-300 shadow-md"
                  : "bg-slate-50/70 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <div className="flex items-center gap-4">
                <span className="w-8 text-center font-black text-slate-500 text-sm">
                  #{lead.displayRank}
                </span>
                <div
                  className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${lead.avatarBg} flex items-center justify-center text-2xl shadow-sm`}
                >
                  {lead.avatar}
                </div>
                <div>
                  <div className="font-extrabold text-slate-800 text-sm flex items-center gap-2">
                    <span>{lead.name}</span>
                    {lead.isCurrentUser && (
                      <span className="text-[10px] font-black bg-blue-600 text-white px-2 py-0.5 rounded-full">
                        YOU
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-400 font-medium">
                    {lead.grade} • {lead.solved} Worlds Solved
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-rose-500 font-bold text-xs hidden sm:flex">
                  <Flame className="w-3.5 h-3.5 fill-rose-500" />
                  <span>{lead.streak}d</span>
                </div>
                <div className="text-right">
                  <div className="font-black text-amber-600 text-base flex items-center gap-1">
                    <Sparkles className="w-4 h-4 text-amber-500" />
                    <span>{lead.points}</span>
                  </div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase">
                    Points
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
