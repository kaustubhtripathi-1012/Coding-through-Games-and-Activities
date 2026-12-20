"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import {
  Gamepad2,
  Trophy,
  Award,
  User,
  Sparkles,
  Flame,
  Star,
  Compass,
  Home,
  ShieldAlert,
  ChevronRight,
} from "lucide-react";

export default function Sidebar({ onClose }) {
  const pathname = usePathname();
  const { user, points, streak, completedLevels, currentAvatar } = useGame();

  const totalStars = Object.values(completedLevels).reduce(
    (acc, curr) => acc + (curr.stars || 0),
    0
  );

  const links = [
    { name: "Home Welcome", href: "/", icon: Home },
    { name: "World Map & Levels", href: "/dashboard", icon: Gamepad2 },
    { name: "Badge Gallery", href: "/badges", icon: Award },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Certificates", href: "/certificates", icon: Award },
    { name: "My Profile & Avatar", href: "/profile", icon: User },
  ];

  return (
    <aside className="w-64 bg-white border-r-2 border-slate-200 flex flex-col h-full min-h-[calc(100vh-65px)] p-4 space-y-6">
      {/* USER QUICK SUMMARY */}
      <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-blue-50 to-indigo-50 border-2 border-blue-200 flex items-center gap-3">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-tr ${currentAvatar.bg} flex items-center justify-center text-2xl shadow-sm`}
        >
          {currentAvatar.icon}
        </div>
        <div className="overflow-hidden">
          <div className="font-extrabold text-slate-800 text-sm truncate">
            {user.name}
          </div>
          <div className="text-[11px] font-bold text-blue-600 truncate">
            {user.grade}
          </div>
        </div>
      </div>

      {/* QUICK STATS */}
      <div className="grid grid-cols-3 gap-1.5 bg-slate-50 p-2.5 rounded-xl border border-slate-200 text-center">
        <div>
          <div className="text-xs font-black text-amber-600">{points}</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase">Pts</div>
        </div>
        <div className="border-x border-slate-200">
          <div className="text-xs font-black text-rose-500">{streak}d</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase">Streak</div>
        </div>
        <div>
          <div className="text-xs font-black text-yellow-500">{totalStars}</div>
          <div className="text-[9px] font-bold text-slate-400 uppercase">Stars</div>
        </div>
      </div>

      {/* NAVIGATION LINKS */}
      <nav className="flex-1 space-y-1.5">
        <div className="px-2 pb-1 text-[10px] font-black uppercase text-slate-400 tracking-wider">
          Navigation
        </div>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;

          return (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => {
                sounds.click();
                if (onClose) onClose();
              }}
              className={`flex items-center justify-between px-3 py-2.5 rounded-xl font-bold text-xs transition-all ${
                isActive
                  ? "bg-blue-50 text-blue-600 border-2 border-blue-200 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 border border-transparent"
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className="w-4 h-4" />
                <span>{link.name}</span>
              </div>
              {isActive && <ChevronRight className="w-3.5 h-3.5 text-blue-600" />}
            </Link>
          );
        })}
      </nav>

      {/* FOOTER TIP */}
      <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-center space-y-1">
        <div className="text-xs font-extrabold text-amber-800">💡 Coding Tip</div>
        <div className="text-[11px] text-amber-700 font-medium">
          Loops reduce line count and earn maximum stars!
        </div>
      </div>
    </aside>
  );
}
