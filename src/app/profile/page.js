"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import { AVATARS } from "@/data/avatars";
import { LEVELS } from "@/data/levels";
import {
  User,
  Sparkles,
  Flame,
  Star,
  Award,
  Check,
  RotateCcw,
  Save,
  GraduationCap,
  Trash2,
  LogOut,
} from "lucide-react";

export default function ProfilePage() {
  const router = useRouter();
  const {
    user,
    points,
    streak,
    badges,
    completedLevels,
    updateUser,
    currentAvatar,
    resetAllProgress,
    logoutStudent,
    clearAllDatabaseData,
    isAuthenticated,
  } = useGame();

  const [name, setName] = useState(user.name || "Alex Coder");
  const [grade, setGrade] = useState(user.grade || "Grade 6");
  const [selectedAvatarId, setSelectedAvatarId] = useState(user.avatarId || "bit-bot");
  const [savedSuccess, setSavedSuccess] = useState(false);

  const totalStars = Object.values(completedLevels).reduce(
    (acc, curr) => acc + (curr.stars || 0),
    0
  );

  const handleSave = (e) => {
    e.preventDefault();
    sounds.click();
    updateUser({
      name: name.trim() || "Young Coder",
      grade,
      avatarId: selectedAvatarId,
    });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  const handleReset = () => {
    if (window.confirm("Are you sure you want to reset all game progress?")) {
      sounds.click();
      resetAllProgress();
    }
  };

  return (
    <div className="py-8 px-4 sm:px-8 max-w-5xl mx-auto w-full space-y-8">
      {/* HEADER HERO */}
      <div className="cartoon-card p-6 sm:p-8 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-600 text-white flex flex-col sm:flex-row items-center gap-6 border-4 border-blue-400">
        <div
          className={`w-24 h-24 rounded-3xl bg-gradient-to-tr ${currentAvatar.bg} flex items-center justify-center text-5xl shadow-cartoon border-4 border-white/50`}
        >
          {currentAvatar.icon}
        </div>
        <div className="space-y-1 text-center sm:text-left flex-grow">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h1 className="text-3xl font-black">{user.name}</h1>
            <span className="px-3 py-0.5 rounded-full bg-white/20 text-xs font-bold uppercase backdrop-blur-sm">
              {user.grade}
            </span>
          </div>
          <p className="text-blue-100 font-medium text-sm">
            {currentAvatar.title} • {currentAvatar.description}
          </p>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-3 gap-2 bg-white/10 backdrop-blur-md p-3 rounded-2xl border border-white/20 text-center">
          <div className="px-2">
            <div className="text-lg font-black text-amber-300">{points}</div>
            <div className="text-[10px] font-bold uppercase text-blue-200">Points</div>
          </div>
          <div className="px-2 border-x border-white/20">
            <div className="text-lg font-black text-rose-300">{streak}</div>
            <div className="text-[10px] font-bold uppercase text-blue-200">Streak</div>
          </div>
          <div className="px-2">
            <div className="text-lg font-black text-yellow-300">
              {totalStars}/{LEVELS.length * 3}
            </div>
            <div className="text-[10px] font-bold uppercase text-blue-200">Stars</div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* EDIT PROFILE FORM */}
        <div className="lg:col-span-6 space-y-6">
          <div className="cartoon-card p-6 bg-white space-y-6">
            <h2 className="text-lg font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
              <User className="w-5 h-5 text-blue-600" />
              <span>Customize Profile</span>
            </h2>

            <form onSubmit={handleSave} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-slate-700 uppercase">
                  Coder Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-slate-700 uppercase">
                  Grade / Class
                </label>
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 bg-white"
                >
                  <option value="Grade 3">Grade 3</option>
                  <option value="Grade 4">Grade 4</option>
                  <option value="Grade 5">Grade 5</option>
                  <option value="Grade 6">Grade 6</option>
                  <option value="Grade 7">Grade 7</option>
                  <option value="Grade 8">Grade 8</option>
                  <option value="Grade 9">Grade 9</option>
                  <option value="Grade 10+">Grade 10+</option>
                </select>
              </div>

              {/* Avatar Selector */}
              <div className="space-y-2">
                <label className="block text-xs font-extrabold text-slate-700 uppercase">
                  Select Mascot Character
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  {AVATARS.map((av) => {
                    const isSelected = selectedAvatarId === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => {
                          sounds.click();
                          setSelectedAvatarId(av.id);
                        }}
                        className={`p-2.5 rounded-xl border-2 transition-all flex flex-col items-center gap-1 ${
                          isSelected
                            ? "border-blue-600 bg-blue-50 ring-2 ring-blue-500 scale-105"
                            : "border-slate-200 hover:border-slate-300 bg-slate-50"
                        }`}
                      >
                        <div
                          className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${av.bg} flex items-center justify-center text-2xl shadow-sm`}
                        >
                          {av.icon}
                        </div>
                        <span className="text-[10px] font-bold text-slate-700 truncate w-full text-center">
                          {av.name.split(" ")[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-2 flex items-center gap-3">
                <button
                  type="submit"
                  className="btn-3d btn-blue flex-1 py-3.5 text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-cartoon"
                >
                  {savedSuccess ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Changes Saved!</span>
                    </>
                  ) : (
                    <>
                      <Save className="w-4 h-4" />
                      <span>Update Profile</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Reset progress */}
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-black text-rose-800 uppercase">
                  Reset Current Progress
                </div>
                <div className="text-xs text-rose-600 font-medium">
                  Reset levels, points, and collected badges for this session.
                </div>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="px-3 py-1.5 rounded-xl bg-rose-200 hover:bg-rose-300 text-rose-800 text-xs font-bold transition-colors"
              >
                Reset Progress
              </button>
            </div>

            {/* Wipe All Database Data */}
            <div className="p-4 rounded-2xl bg-slate-100 border-2 border-slate-200 flex items-center justify-between">
              <div>
                <div className="text-xs font-black text-slate-800 uppercase flex items-center gap-1">
                  <Trash2 className="w-3.5 h-3.5 text-rose-500" />
                  <span>Wipe All Student Database Data</span>
                </div>
                <div className="text-xs text-slate-500 font-medium">
                  Removes all registered student accounts and saved login sessions.
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (
                    window.confirm(
                      "Are you sure you want to completely remove all registered student and login database data?"
                    )
                  ) {
                    sounds.click();
                    clearAllDatabaseData();
                    alert("All student register & login database data has been removed.");
                    router.push("/login");
                  }
                }}
                className="px-3 py-1.5 rounded-xl bg-slate-200 hover:bg-rose-100 hover:text-rose-700 text-slate-700 text-xs font-bold transition-colors"
              >
                Wipe Database
              </button>
            </div>

            {/* Logout button */}
            {isAuthenticated && (
              <button
                type="button"
                onClick={() => {
                  sounds.click();
                  logoutStudent();
                  router.push("/login");
                }}
                className="w-full py-2.5 rounded-xl border-2 border-slate-200 hover:border-slate-300 bg-white text-slate-600 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors"
              >
                <LogOut className="w-4 h-4 text-slate-400" />
                <span>Log Out of Student Account ({user.name})</span>
              </button>
            )}
          </div>
        </div>

        {/* BADGES GALLERY */}
        <div className="lg:col-span-6 space-y-6">
          <div className="cartoon-card p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-black text-slate-800 uppercase tracking-wider flex items-center gap-2">
                <Award className="w-5 h-5 text-amber-500" />
                <span>Earned Badges ({badges.length})</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {badges.map((b) => (
                <div
                  key={b.id}
                  className="p-3.5 rounded-2xl bg-amber-50/60 border-2 border-amber-200 flex items-center gap-3"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-2xl shadow-sm">
                    {b.icon}
                  </div>
                  <div>
                    <div className="font-extrabold text-slate-800 text-sm">{b.name}</div>
                    <div className="text-[11px] text-slate-500 font-medium">
                      {b.description}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
