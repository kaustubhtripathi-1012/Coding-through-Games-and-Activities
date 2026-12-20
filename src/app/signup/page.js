"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import { AVATARS } from "@/data/avatars";
import {
  Sparkles,
  ArrowRight,
  User,
  GraduationCap,
  Mail,
  Lock,
  Eye,
  EyeOff,
  CheckCircle2,
  AlertCircle,
  ShieldCheck,
  Trash2,
} from "lucide-react";

export default function SignUpPage() {
  const router = useRouter();
  const { registerStudent, clearAllDatabaseData, isAuthenticated } = useGame();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [grade, setGrade] = useState("Grade 6");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [selectedAvatar, setSelectedAvatar] = useState("bit-bot");
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    sounds.click();
    setErrorMessage("");

    if (!name.trim()) {
      setErrorMessage("Please enter your student name.");
      return;
    }

    if (!username.trim()) {
      setErrorMessage("Please choose a unique username for login.");
      return;
    }

    if (password.length < 4) {
      setErrorMessage("Password should be at least 4 characters.");
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match! Please check and re-enter.");
      return;
    }

    if (!agreeTerms) {
      setErrorMessage("Please accept the student code of conduct.");
      return;
    }

    const res = registerStudent({
      name: name.trim(),
      username: username.trim(),
      email: email.trim(),
      password,
      grade,
      avatarId: selectedAvatar,
    });

    if (res.success) {
      sounds.win();
      setSuccessMessage(`Account created for ${name}! Redirecting to Adventure Map...`);
      setTimeout(() => {
        router.push("/dashboard");
      }, 1200);
    } else {
      sounds.error();
      setErrorMessage(res.error || "Failed to register. Please try again.");
    }
  };

  const handleClearDatabase = () => {
    if (window.confirm("Are you sure you want to remove all student register & login database data?")) {
      sounds.click();
      clearAllDatabaseData();
      alert("All student registration and login data has been completely removed.");
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="cartoon-card max-w-2xl w-full p-8 sm:p-10 space-y-8 bg-white border-4 border-blue-400">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-3xl bg-gradient-to-tr from-blue-600 to-indigo-600 text-white flex items-center justify-center text-3xl shadow-cartoon border-2 border-white/50 animate-bounce">
            🚀
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-slate-800 tracking-tight">
            New Student Registration
          </h1>
          <p className="text-slate-500 font-medium text-sm max-w-md mx-auto">
            Create your official student coding passport. Track 5 adventure worlds, 25 stages, medals, and earn verified certificates!
          </p>
        </div>

        {/* Error / Success Banners */}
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

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Row 1: Name & Username */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                Student Full Name *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Maya Chen"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
                />
                <User className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                Choose Username (for Login) *
              </label>
              <div className="relative">
                <input
                  type="text"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="e.g. mayacoder"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
                />
                <Sparkles className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row 2: Grade & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                School Grade / Class *
              </label>
              <div className="relative">
                <select
                  value={grade}
                  onChange={(e) => setGrade(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm bg-white cursor-pointer"
                >
                  <option value="Grade 3">Grade 3 (Ages 8-9)</option>
                  <option value="Grade 4">Grade 4 (Ages 9-10)</option>
                  <option value="Grade 5">Grade 5 (Ages 10-11)</option>
                  <option value="Grade 6">Grade 6 (Ages 11-12)</option>
                  <option value="Grade 7">Grade 7 (Ages 12-13)</option>
                  <option value="Grade 8">Grade 8 (Ages 13-14)</option>
                  <option value="Grade 9">Grade 9 (Ages 14-15)</option>
                  <option value="Grade 10+">Grade 10+ (High School)</option>
                </select>
                <GraduationCap className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                Email Address (Optional)
              </label>
              <div className="relative">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. student@school.edu"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
                />
                <Mail className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Row 3: Passwords */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                Create Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 4 characters"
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

            <div className="space-y-1.5">
              <label className="block text-xs font-black uppercase text-slate-700">
                Confirm Password *
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-blue-500 focus:outline-none font-bold text-slate-800 text-sm"
                />
                <Lock className="absolute right-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Choose Avatar */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="block text-xs font-black uppercase text-slate-700">
                Select Your Coding Mascot
              </label>
              <span className="text-[11px] font-bold text-blue-600">
                {AVATARS.find((a) => a.id === selectedAvatar)?.name}
              </span>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
              {AVATARS.map((av) => {
                const isSelected = selectedAvatar === av.id;
                return (
                  <button
                    key={av.id}
                    type="button"
                    onClick={() => {
                      sounds.click();
                      setSelectedAvatar(av.id);
                    }}
                    className={`p-2.5 rounded-2xl border-2 transition-all flex flex-col items-center gap-1 text-center ${
                      isSelected
                        ? "border-blue-600 bg-blue-50 ring-2 ring-blue-500 scale-105 shadow-sm"
                        : "border-slate-200 hover:border-slate-300 bg-slate-50"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${av.bg} flex items-center justify-center text-2xl shadow-sm`}
                    >
                      {av.icon}
                    </div>
                    <span className="text-[10px] font-bold text-slate-700 truncate w-full">
                      {av.name.split(" ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Terms Agreement */}
          <div className="flex items-center gap-2 pt-1">
            <input
              type="checkbox"
              id="terms"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500 cursor-pointer"
            />
            <label htmlFor="terms" className="text-xs text-slate-600 font-medium cursor-pointer">
              I agree to the CodeQuest Student Code of Conduct (Be curious, kind & creative! 🚀)
            </label>
          </div>

          {/* Submit Action */}
          <div className="space-y-4 pt-2">
            <button
              type="submit"
              className="btn-3d btn-blue w-full py-4 text-white font-black text-base flex items-center justify-center gap-2 shadow-cartoon"
            >
              <span>Create Student Account & Start Quest</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <div className="text-center text-xs font-bold text-slate-500">
              Already registered?{" "}
              <Link
                href="/login"
                onClick={() => sounds.click()}
                className="text-blue-600 hover:text-blue-800 underline underline-offset-2 ml-1"
              >
                Log In to Student Account &rarr;
              </Link>
            </div>
          </div>
        </form>

        {/* Database Clean / Reset Utility */}
        <div className="pt-6 border-t border-slate-200 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
            <span>Safe Local Student Database</span>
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
