"use client";

import React from "react";

export default function RobotMascot({ mood = "happy", message = "", className = "" }) {
  // mood: 'happy' | 'thinking' | 'excited' | 'glitch'

  return (
    <div className={`flex items-start gap-4 ${className}`}>
      {/* Robot SVG Avatar */}
      <div className="relative w-16 h-16 flex-shrink-0">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-blue-400 to-blue-600 p-2 shadow-cartoon border-2 border-blue-700 flex flex-col items-center justify-between">
          {/* Antenna */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 flex flex-col items-center">
            <div className={`w-3 h-3 rounded-full ${mood === 'glitch' ? 'bg-red-500 animate-ping' : 'bg-amber-400 shadow-glow'}`} />
            <div className="w-1 h-2 bg-slate-600" />
          </div>

          {/* Screen / Visor */}
          <div className="w-full h-7 bg-slate-900 rounded-lg flex items-center justify-center gap-2 px-1 mt-1 border border-slate-700">
            {mood === "glitch" ? (
              <span className="text-red-400 text-xs font-mono font-bold tracking-tighter">!ERR!</span>
            ) : mood === "thinking" ? (
              <>
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse delay-100" />
              </>
            ) : mood === "excited" ? (
              <>
                <div className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-bounce" />
                <div className="w-2.5 h-2.5 rounded-full bg-amber-300 animate-bounce delay-75" />
              </>
            ) : (
              <>
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-300" />
                <div className="w-2.5 h-2.5 rounded-full bg-cyan-300" />
              </>
            )}
          </div>

          {/* Mouth / LED indicators */}
          <div className="flex gap-1 items-center pb-0.5">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            <div className="w-4 h-1 rounded-full bg-white/70" />
            <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />
          </div>
        </div>
      </div>

      {/* Speech Balloon */}
      {message && (
        <div className="relative bg-white border-2 border-slate-200 shadow-cartoon rounded-2xl p-3 max-w-sm">
          <div className="text-sm font-bold text-slate-800 leading-snug">{message}</div>
          {/* Arrow */}
          <div className="absolute top-4 -left-2 w-3 h-3 bg-white border-l-2 border-b-2 border-slate-200 rotate-45" />
        </div>
      )}
    </div>
  );
}
