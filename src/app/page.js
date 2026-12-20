"use client";

import React from "react";
import Link from "next/link";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import { AVATARS } from "@/data/avatars";
import { WORLDS } from "@/data/levels";
import {
  Sparkles,
  ArrowRight,
  Puzzle,
  Blocks,
  Award,
  Zap,
  Play,
  CheckCircle2,
  Users,
  Compass,
  LogIn,
  UserPlus,
  ShieldCheck,
  GraduationCap,
  Trophy,
} from "lucide-react";

export default function HomePage() {
  const { user, isAuthenticated } = useGame();

  return (
    <div className="flex flex-col gap-16 py-8 px-4 sm:px-8 max-w-7xl mx-auto w-full">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-blue-500 via-indigo-600 to-purple-700 text-white p-8 sm:p-14 shadow-2xl border-4 border-blue-400">
        {/* Background decorative glows */}
        <div className="absolute -top-12 -right-12 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-12 w-72 h-72 bg-purple-400/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-md border border-white/30 text-amber-300 font-black text-xs tracking-wider uppercase">
              <Sparkles className="w-4 h-4" />
              <span>Interactive Coding Games for Students</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
              Code Your Way to <br />
              <span className="text-amber-300 underline decoration-wavy decoration-amber-400">
                Adventure!
              </span>
            </h1>

            <p className="text-lg sm:text-xl text-blue-100 font-medium max-w-xl leading-relaxed">
              Command Bit the Robot through 5 thrilling worlds and 25 escalating puzzle stages. Learn real computer science algorithms without typing complex syntax!
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <Link
                href="/signup"
                onClick={() => sounds.click()}
                className="btn-3d btn-amber px-8 py-4 text-slate-900 font-black text-lg flex items-center gap-3 shadow-cartoon hover:scale-105 transition-transform"
              >
                <UserPlus className="w-5 h-5 text-slate-900" />
                <span>Sign Up Free</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link
                href="/login"
                onClick={() => sounds.click()}
                className="btn-3d bg-white/20 hover:bg-white/30 text-white border-2 border-white/40 px-6 py-4 rounded-2xl font-black text-base flex items-center gap-2 backdrop-blur-md hover:scale-105 transition-transform"
              >
                <LogIn className="w-5 h-5" />
                <span>Student Login</span>
              </Link>

              <Link
                href="/dashboard"
                onClick={() => sounds.click()}
                className="btn-3d btn-blue px-6 py-4 text-white font-extrabold text-base flex items-center gap-2 shadow-cartoon-sm"
              >
                <Play className="w-4 h-4 fill-white" />
                <span>Explore Worlds</span>
              </Link>
            </div>

            {/* Quick trust metrics */}
            <div className="flex flex-wrap items-center gap-6 pt-4 text-blue-100 text-xs sm:text-sm font-bold">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>5 Worlds • 25 Escalating Stages</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Official Course Certificates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-300" />
                <span>Instant In-Browser Simulator</span>
              </div>
            </div>
          </div>

          {/* Hero Visual Mascot Showcase */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center relative">
            <div className="relative w-full max-w-sm bg-white/10 backdrop-blur-md p-6 rounded-3xl border-2 border-white/20 shadow-2xl">
              <div className="text-center space-y-4">
                <div className="w-28 h-28 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-6xl shadow-cartoon border-4 border-amber-500 animate-float">
                  🤖
                </div>
                <div>
                  <div className="text-2xl font-black text-white">Meet Bit the Robot!</div>
                  <div className="text-amber-200 font-bold text-sm">Your Personal Coding Companion</div>
                </div>
                <div className="bg-slate-900/80 rounded-2xl p-4 text-left font-mono text-xs text-emerald-400 border border-emerald-500/30 space-y-1 shadow-inner">
                  <div className="text-slate-400">// Bit's Autonomous Mission</div>
                  <div><span className="text-purple-400">repeat</span> (4) &#123;</div>
                  <div className="pl-4 text-cyan-300">robot.moveForward();</div>
                  <div className="pl-4 text-amber-300">robot.collectBattery();</div>
                  <div>&#125;</div>
                  <div className="text-emerald-300 font-bold pt-1">&#10003; 100% Puzzle Solved! ★★★</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5 ADVENTURE WORLDS SHOWCASE */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-blue-600 font-black text-xs uppercase tracking-widest bg-blue-50 py-1 px-3 rounded-full inline-block border border-blue-200">
            Adventure Map Curriculum
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800">
            5 Worlds • 25 Escalating Stages
          </h2>
          <p className="text-slate-600 font-medium text-sm sm:text-base">
            Every stage gets progressively more challenging than the previous one, building computer science intuition step-by-step!
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {WORLDS.map((w) => (
            <div
              key={w.id}
              className="cartoon-card p-5 bg-white border-2 border-slate-200 hover:border-blue-400 transition-all flex flex-col justify-between space-y-3 shadow-sm hover:shadow-cartoon"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-2xl p-2 rounded-xl bg-slate-100 border border-slate-200">
                    {w.icon}
                  </span>
                  <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-100 text-blue-700">
                    World {w.id}
                  </span>
                </div>
                <h3 className="text-base font-black text-slate-800 leading-snug">
                  {w.name}
                </h3>
                <p className="text-[11px] font-bold text-blue-600 uppercase">
                  {w.concept}
                </p>
                <p className="text-slate-500 text-xs line-clamp-3">
                  {w.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] font-black text-slate-600">
                <span>5 Stages</span>
                <span className="text-emerald-600 font-bold">Escalating Ramp</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS (3-STEP JOURNEY) */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="text-purple-600 font-black text-xs uppercase tracking-widest bg-purple-50 py-1 px-3 rounded-full inline-block border border-purple-200">
            Simple 3-Step Journey
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-800">
            How Coding Through Games Works
          </h2>
          <p className="text-slate-600 font-medium">
            Designed specifically for school students. You don&apos;t need to memorize difficult syntax. Just think logically!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="cartoon-card p-6 space-y-4 bg-white border-2 border-blue-200">
            <div className="w-14 h-14 rounded-2xl bg-blue-100 text-blue-600 flex items-center justify-center text-2xl font-black shadow-sm">
              1
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">1. Pick Your World</h3>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              Explore 5 distinct story worlds with 5 stages each (25 total levels), starting from simple straight lines to navigating tricky water traps and overcoming the Cyber Core Boss.
            </p>
          </div>

          <div className="cartoon-card p-6 space-y-4 bg-white border-2 border-purple-200">
            <div className="w-14 h-14 rounded-2xl bg-purple-100 text-purple-600 flex items-center justify-center text-2xl font-black shadow-sm">
              2
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">2. Arrange Logic Blocks</h3>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              Drag, click, and combine visual code blocks like <code>Move</code>, <code>Turn 90°</code>, and <code>Repeat Loops</code> to build your algorithm.
            </p>
          </div>

          <div className="cartoon-card p-6 space-y-4 bg-white border-2 border-emerald-200">
            <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-black shadow-sm">
              3
            </div>
            <h3 className="text-xl font-extrabold text-slate-800">3. Run Robot Live & Win Medals</h3>
            <p className="text-slate-600 text-sm font-medium leading-relaxed">
              Press &quot;Run Code&quot; and watch Bit physically navigate the grid, pick up batteries, avoid traps, and celebrate victory with confetti and official certificates!
            </p>
          </div>
        </div>
      </section>

      {/* AVATAR GALLERY SHOWCASE */}
      <section className="cartoon-card p-8 sm:p-12 space-y-8 bg-gradient-to-b from-white to-blue-50/50 border-2 border-blue-200">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="text-blue-600 font-black text-xs uppercase tracking-wider">
              Student Personas
            </div>
            <h2 className="text-3xl font-black text-slate-800 mt-1">
              Choose Your Coding Mascot
            </h2>
            <p className="text-slate-600 font-medium mt-1">
              Select your favorite champion when you register your free student account!
            </p>
          </div>
          <Link
            href="/signup"
            onClick={() => sounds.click()}
            className="btn-3d btn-blue px-6 py-2.5 font-bold text-sm inline-flex items-center gap-2 self-start"
          >
            <span>Register With Avatar</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {AVATARS.map((avatar) => (
            <div
              key={avatar.id}
              className="bg-white border-2 border-slate-200 rounded-2xl p-4 text-center space-y-2 shadow-sm hover:scale-105 hover:border-blue-400 transition-all cursor-pointer"
            >
              <div
                className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-tr ${avatar.bg} flex items-center justify-center text-3xl shadow-cartoon-sm`}
              >
                {avatar.icon}
              </div>
              <div className="font-extrabold text-slate-800 text-sm">{avatar.name}</div>
              <div className="text-[11px] font-bold text-slate-500 bg-slate-100 py-0.5 px-2 rounded-md">
                {avatar.title}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CALL TO ACTION */}
      <section className="cartoon-card bg-gradient-to-r from-blue-600 to-indigo-700 text-white p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-xl border-4 border-blue-400">
        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-400 text-slate-900 flex items-center justify-center text-3xl shadow-cartoon">
          🏆
        </div>
        <h2 className="text-3xl sm:text-4xl font-black">
          Ready to Solve Your First Code Puzzle?
        </h2>
        <p className="text-blue-100 font-medium max-w-xl mx-auto text-base sm:text-lg">
          Join thousands of young students learning the fundamentals of computer science through games and interactive logic!
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link
            href="/signup"
            onClick={() => sounds.click()}
            className="btn-3d btn-amber px-10 py-4 font-black text-lg text-slate-900 shadow-cartoon hover:scale-105 transition-transform flex items-center gap-2"
          >
            <UserPlus className="w-5 h-5" />
            <span>Create Free Student Account</span>
          </Link>
          <Link
            href="/login"
            onClick={() => sounds.click()}
            className="btn-3d bg-white/20 hover:bg-white/30 text-white border-2 border-white/40 px-8 py-4 rounded-2xl font-black text-base flex items-center gap-2 backdrop-blur-md"
          >
            <LogIn className="w-5 h-5" />
            <span>Student Login</span>
          </Link>
        </div>
      </section>
    </div>
  );
}
