import React from "react";
import Link from "next/link";
import { Heart, Sparkles, Code2, ShieldCheck, Compass } from "lucide-react";

export default function Footer() {
  return (
    <footer className="no-print mt-auto border-t-2 border-slate-200 bg-white py-10 px-4 sm:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center text-xl shadow-cartoon-sm">
            🤖
          </div>
          <div>
            <div className="font-extrabold text-slate-800 text-lg tracking-tight">
              CodeQuest
            </div>
            <div className="text-xs text-slate-500 font-medium">
              Coding Through Games and Activities
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-sm font-bold text-slate-600">
          <Link href="/dashboard" className="hover:text-blue-600 transition-colors">
            All Worlds
          </Link>
          <Link href="/leaderboard" className="hover:text-blue-600 transition-colors">
            Leaderboard
          </Link>
          <Link href="/certificates" className="hover:text-blue-600 transition-colors">
            Certificates
          </Link>
          <Link href="/profile" className="hover:text-blue-600 transition-colors">
            Profile & Badges
          </Link>
        </div>

        <div className="flex items-center gap-1 text-xs text-slate-400 font-semibold text-center md:text-right">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
          <span>for young coders & school students</span>
        </div>
      </div>
      <div className="text-center text-xs text-slate-400 font-medium mt-6">
        © {new Date().getFullYear()} CodeQuest • Learn Programming Logic Through Interactive Play.
      </div>
    </footer>
  );
}
