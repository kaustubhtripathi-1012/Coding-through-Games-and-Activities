"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useGame } from "@/context/GameContext";
import { sounds } from "@/utils/soundEffects";
import {
  Gamepad2,
  Trophy,
  Award,
  User,
  Volume2,
  VolumeX,
  Flame,
  Sparkles,
  Menu,
  X,
  LogIn,
  UserPlus,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const {
    points,
    streak,
    currentAvatar,
    user,
    isAuthenticated,
    logoutStudent,
    soundEnabled,
    toggleSound,
  } = useGame();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: "Play & Levels", href: "/dashboard", icon: Gamepad2 },
    { name: "Badges", href: "/badges", icon: Award },
    { name: "Leaderboard", href: "/leaderboard", icon: Trophy },
    { name: "Certificates", href: "/certificates", icon: Award },
  ];

  const handleSoundToggle = () => {
    toggleSound();
    sounds.enabled = !soundEnabled;
    if (!soundEnabled) {
      sounds.click();
    }
  };

  const handleLogout = () => {
    sounds.click();
    logoutStudent();
    router.push("/login");
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b-2 border-slate-200 px-4 sm:px-8 py-3 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Brand Logo */}
        <Link
          href="/"
          onClick={() => sounds.click()}
          className="flex items-center gap-2 group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-500 flex items-center justify-center text-white shadow-cartoon-sm group-hover:scale-105 transition-transform">
            <span className="text-2xl">🤖</span>
          </div>
          <div>
            <div className="flex items-center gap-1 font-extrabold text-xl tracking-tight text-slate-800">
              <span>Code</span>
              <span className="text-blue-600">Quest</span>
            </div>
            <div className="text-[10px] font-bold tracking-widest text-slate-400 uppercase -mt-1 hidden sm:block">
              Learn by Playing
            </div>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => sounds.click()}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl font-bold text-sm transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-2 border-blue-200"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* Right Action Widgets */}
        <div className="flex items-center gap-2.5">
          {/* Sound Toggle */}
          <button
            onClick={handleSoundToggle}
            title={soundEnabled ? "Mute Game Sound" : "Enable Game Sound"}
            className="p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
          >
            {soundEnabled ? (
              <Volume2 className="w-5 h-5 text-blue-600" />
            ) : (
              <VolumeX className="w-5 h-5 text-slate-400" />
            )}
          </button>

          {isAuthenticated ? (
            <>
              {/* Points Pill */}
              <div className="flex items-center gap-1.5 bg-amber-50 border-2 border-amber-200 px-3 py-1.5 rounded-full text-amber-900 font-extrabold text-sm shadow-sm">
                <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                <span>{points}</span>
                <span className="text-xs text-amber-600 font-bold hidden sm:inline">pts</span>
              </div>

              {/* Streak Pill */}
              <div className="hidden sm:flex items-center gap-1 bg-rose-50 border-2 border-rose-200 px-3 py-1.5 rounded-full text-rose-700 font-extrabold text-sm shadow-sm">
                <Flame className="w-4 h-4 text-rose-500 fill-rose-500" />
                <span>{streak}</span>
                <span className="text-xs text-rose-500 font-bold">days</span>
              </div>

              {/* User Profile Chip */}
              <Link
                href="/profile"
                onClick={() => sounds.click()}
                className="flex items-center gap-2 pl-2 pr-3 py-1 rounded-full border-2 border-slate-200 hover:border-blue-400 bg-white transition-all shadow-sm group"
                title="View Student Profile"
              >
                <div
                  className={`w-8 h-8 rounded-full bg-gradient-to-tr ${currentAvatar.bg} flex items-center justify-center text-base shadow-sm`}
                >
                  {currentAvatar.icon}
                </div>
                <span className="font-bold text-xs text-slate-700 group-hover:text-blue-600 hidden md:inline">
                  {user.name}
                </span>
              </Link>

              {/* Log out button */}
              <button
                onClick={handleLogout}
                title="Log Out Student"
                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-colors hidden sm:block"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </>
          ) : (
            <div className="flex items-center gap-2">
              <Link
                href="/login"
                onClick={() => sounds.click()}
                className="px-3.5 py-1.5 rounded-xl font-black text-xs text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5 border border-slate-200"
              >
                <LogIn className="w-3.5 h-3.5 text-blue-600" />
                <span>Log In</span>
              </Link>

              <Link
                href="/signup"
                onClick={() => sounds.click()}
                className="btn-3d btn-amber px-3.5 py-1.5 rounded-xl font-black text-xs text-slate-900 shadow-sm flex items-center gap-1.5"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Sign Up Free</span>
              </Link>
            </div>
          )}

          {/* Mobile menu hamburger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 md:hidden text-slate-600 hover:bg-slate-100 rounded-xl"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden pt-4 pb-2 border-t border-slate-200 mt-3 space-y-2">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => {
                  sounds.click();
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold text-sm ${
                  isActive
                    ? "bg-blue-50 text-blue-600 border-2 border-blue-200"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-5 h-5" />
                {link.name}
              </Link>
            );
          })}

          {isAuthenticated ? (
            <>
              <Link
                href="/profile"
                onClick={() => {
                  sounds.click();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold text-sm text-slate-600 hover:bg-slate-100"
              >
                <User className="w-5 h-5" />
                My Profile & Certificates
              </Link>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleLogout();
                }}
                className="w-full text-left flex items-center gap-3 px-4 py-2.5 rounded-xl font-bold text-sm text-rose-600 hover:bg-rose-50"
              >
                <LogOut className="w-5 h-5" />
                Log Out ({user.name})
              </button>
            </>
          ) : (
            <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
              <Link
                href="/login"
                onClick={() => {
                  sounds.click();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm bg-slate-100 text-slate-800"
              >
                <LogIn className="w-4 h-4" />
                Student Login
              </Link>
              <Link
                href="/signup"
                onClick={() => {
                  sounds.click();
                  setMobileMenuOpen(false);
                }}
                className="btn-3d btn-amber flex items-center justify-center gap-2 py-2.5 rounded-xl font-bold text-sm text-slate-900"
              >
                <UserPlus className="w-4 h-4" />
                Sign Up Free
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}
