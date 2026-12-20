"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import {
  Sparkles,
  ArrowRight,
  User,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  Play,
  Trash2,
  ShieldCheck,
} from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const { loginStudent, loginDemoStudent, clearAllDatabaseData, isAuthenticated, user } = useGame();

  const [usernameOrEmail, setUsernameOrEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    sounds.click();
    setErrorMessage("");

    if (!usernameOrEmail.trim()) {
      setErrorMessage("Please enter your username or email.");
      return;
    }

    const res = loginStudent({
      usernameOrEmail: usernameOrEmail.trim(),
      password,
    });

    if (res.success) {
      sounds.win();
      setSuccessMessage(`Welcome back, ${res.student.name}! Loading your quest...`);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1000);
    } else {
      sounds.error();
      setErrorMessage(res.error || "Login failed. Check your username and password.");
    }
  };

  const handleDemoLogin = () => {
    sounds.click();
    const res = loginDemoStudent();
    sounds.win();
    setSuccessMessage("Logged in as Demo Student (Alex Coder)! Redirecting...");
    setTimeout(() => {
      router.push("/dashboard");
    }, 1000);
  };

  const handleClearDatabase = () => {
    if (window.confirm("Are you sure you want to remove all student register & login database data?")) {
      sounds.click();
      clearAllDatabaseData();
      setUsernameOrEmail("");
      setPassword("");
      alert("All student registration and login database data has been removed.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="cartoon-card max-w-md w-full p-8 sm:p-10 space-y-8 bg-white border-4 border-blue-400">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-cartoon border-2 border-white/50 animate-float">
            🤖
          </div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">
            Student Login
          </h1>
          <p className="text-slate-500 font-medium text-sm">
            Enter your student username or email to resume your coding adventure!
          </p>
        </div>

        {/* Error / Success Alerts */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border-2 border-rose-300 text-rose-700 text-xs font-bold flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}
        {successMessage && (
          <div className="p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-700 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600" />
            <span>{successMessage}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Username or Email */}
          <div className="space-y-1.5">
            <label className="block text-xs font-black uppercase text-slate-700">
              Student Username or Email
            </label>
            <div className="relative">
              <input
                type="text"
                required
                value={usernameOrEmail}
                onChange={(e) => setUsernameOrEmail(e.target.value)}
                placeholder="e.g. mayacoder or alex@codequest.fun"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
              />
              <User className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-black uppercase text-slate-700">
                Password
              </label>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-3.5 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember me */}
          <div className="flex items-center justify-between text-xs">
            <label className="flex items-center gap-2 text-slate-600 font-medium cursor-pointer">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
              />
              <span>Remember me on this browser</span>
            </label>
          </div>

          {/* Primary Login Button */}
          <div className="space-y-3 pt-2">
            <button
              type="submit"
              className="btn-3d btn-blue w-full py-3.5 text-white font-black text-base flex items-center justify-center gap-2 shadow-cartoon"
            >
              <span>Log In & Continue Quest</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {/* Quick Demo Test Login */}
            <button
              type="button"
              onClick={handleDemoLogin}
              className="btn-3d btn-amber w-full py-3 text-slate-900 font-extrabold text-xs flex items-center justify-center gap-2 shadow-cartoon-sm"
            >
              <Play className="w-3.5 h-3.5 fill-slate-900" />
              <span>Quick Demo Login (Alex Coder)</span>
            </button>
          </div>

          {/* Link to Register / Sign Up */}
          <div className="pt-2 text-center text-xs font-bold text-slate-600 border-t border-slate-100">
            Don&apos;t have a student account yet?{" "}
            <Link
              href="/signup"
              onClick={() => sounds.click()}
              className="text-blue-600 hover:text-blue-800 underline underline-offset-2 ml-1"
            >
              Register / Sign Up Free &rarr;
            </Link>
          </div>
        </form>

        {/* Database Clean / Reset Utility */}
        <div className="pt-4 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Safe Local Database</span>
          </div>
          <button
            type="button"
            onClick={handleClearDatabase}
            title="Wipe registered students database"
            className="flex items-center gap-1 text-slate-400 hover:text-rose-600 transition-colors font-semibold"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Student Database Data</span>
          </button>
        </div>
      </div>
    </div>
  );
}
