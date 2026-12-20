"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { AVATARS } from "@/data/avatars";
import { LEVELS } from "@/data/levels";

const GameContext = createContext(null);

const STUDENTS_DB_KEY = "codequest_registered_students_v2";
const ACTIVE_SESSION_KEY = "codequest_active_session_v2";

const DEFAULT_GUEST_USER = {
  id: "guest",
  name: "Guest Coder",
  username: "guest",
  email: "guest@codequest.fun",
  avatarId: "bit-bot",
  grade: "Grade 6",
  title: "Novice Coder",
};

const DEFAULT_GAME_STATE = {
  points: 0,
  streak: 1,
  unlockedLevels: [1],
  completedLevels: {},
  badges: [],
  certificates: [],
  soundEnabled: true,
};

export function GameProvider({ children }) {
  const [students, setStudents] = useState([]);
  const [user, setUser] = useState(DEFAULT_GUEST_USER);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [gameState, setGameState] = useState(DEFAULT_GAME_STATE);
  const [isLoaded, setIsLoaded] = useState(false);

  // Initialize and load storage
  useEffect(() => {
    try {
      // 1. Load registered students database
      const rawStudents = localStorage.getItem(STUDENTS_DB_KEY);
      const parsedStudents = rawStudents ? JSON.parse(rawStudents) : [];
      setStudents(parsedStudents);

      // 2. Load active session
      const activeSessionRaw = localStorage.getItem(ACTIVE_SESSION_KEY);
      if (activeSessionRaw) {
        const activeStudent = JSON.parse(activeSessionRaw);
        // Find latest data in students database
        const found = parsedStudents.find((s) => s.id === activeStudent.id) || activeStudent;
        setUser({
          id: found.id,
          name: found.name,
          username: found.username,
          email: found.email,
          grade: found.grade,
          avatarId: found.avatarId,
          title: found.title || "Novice Coder",
        });
        setIsAuthenticated(true);
        if (found.gameState) {
          setGameState((prev) => ({ ...prev, ...found.gameState }));
        }
      } else {
        // Clean guest initial state
        setUser(DEFAULT_GUEST_USER);
        setIsAuthenticated(false);
      }
    } catch (e) {
      console.error("Failed to initialize CodeQuest database:", e);
    } finally {
      setIsLoaded(true);
    }
  }, []);

  // Persist student game state changes
  const persistCurrentProgress = (newGameState, updatedUser = user) => {
    setGameState(newGameState);
    if (!isAuthenticated || !updatedUser || updatedUser.id === "guest") {
      return;
    }

    try {
      // Update in active session
      const sessionUser = {
        ...updatedUser,
        gameState: newGameState,
      };
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(sessionUser));

      // Update in registered students database
      const updatedStudents = students.map((s) =>
        s.id === updatedUser.id ? { ...s, ...updatedUser, gameState: newGameState } : s
      );
      setStudents(updatedStudents);
      localStorage.setItem(STUDENTS_DB_KEY, JSON.stringify(updatedStudents));
    } catch (e) {
      console.error("Failed to persist student data:", e);
    }
  };

  // Register New Student
  const registerStudent = ({ name, username, email, password, grade, avatarId }) => {
    const cleanUsername = username.trim().toLowerCase();
    const cleanEmail = (email || "").trim().toLowerCase();

    // Check if username already exists
    if (students.some((s) => s.username.toLowerCase() === cleanUsername)) {
      return {
        success: false,
        error: "This username is already registered. Please choose another or log in.",
      };
    }

    const newStudentState = {
      points: 50, // Welcome bonus points!
      streak: 1,
      unlockedLevels: [1],
      completedLevels: {},
      badges: [
        {
          id: "first_login",
          name: "First Login",
          icon: "🚀",
          description: "Began the coding adventure",
          date: new Date().toLocaleDateString(),
        },
      ],
      certificates: [],
      soundEnabled: true,
    };

    const newStudent = {
      id: "student_" + Date.now() + "_" + Math.random().toString(36).substring(2, 6),
      name: name.trim() || "Young Coder",
      username: cleanUsername,
      email: cleanEmail,
      password: password || "123456",
      grade: grade || "Grade 6",
      avatarId: avatarId || "bit-bot",
      title: "Novice Coder",
      createdAt: new Date().toISOString(),
      gameState: newStudentState,
    };

    const updatedList = [...students, newStudent];
    setStudents(updatedList);
    try {
      localStorage.setItem(STUDENTS_DB_KEY, JSON.stringify(updatedList));
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(newStudent));
    } catch (e) {}

    setUser({
      id: newStudent.id,
      name: newStudent.name,
      username: newStudent.username,
      email: newStudent.email,
      grade: newStudent.grade,
      avatarId: newStudent.avatarId,
      title: newStudent.title,
    });
    setIsAuthenticated(true);
    setGameState(newStudentState);

    return { success: true, student: newStudent };
  };

  // Student Login
  const loginStudent = ({ usernameOrEmail, password }) => {
    const query = (usernameOrEmail || "").trim().toLowerCase();
    const student = students.find(
      (s) => s.username.toLowerCase() === query || (s.email && s.email.toLowerCase() === query)
    );

    if (!student) {
      return {
        success: false,
        error: "No student account found with this username or email. Please sign up first!",
      };
    }

    if (student.password && student.password !== password) {
      return {
        success: false,
        error: "Incorrect password. Please try again.",
      };
    }

    const studentState = student.gameState || {
      ...DEFAULT_GAME_STATE,
      unlockedLevels: [1],
    };

    setUser({
      id: student.id,
      name: student.name,
      username: student.username,
      email: student.email,
      grade: student.grade,
      avatarId: student.avatarId,
      title: student.title || "Novice Coder",
    });
    setIsAuthenticated(true);
    setGameState(studentState);

    try {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(student));
    } catch (e) {}

    return { success: true, student };
  };

  // Quick Demo Student Login (for tests/evaluators)
  const loginDemoStudent = () => {
    const demoStudent = {
      id: "demo_alex_coder",
      name: "Alex Coder",
      username: "alex_coder",
      email: "alex@codequest.fun",
      password: "demo",
      grade: "Grade 6",
      avatarId: "bit-bot",
      title: "Logic Explorer",
      createdAt: new Date().toISOString(),
      gameState: {
        points: 150,
        streak: 3,
        unlockedLevels: [1, 2, 3],
        completedLevels: {
          1: { stars: 3, score: 100, blocksUsed: 3, completedAt: new Date().toISOString() },
          2: { stars: 2, score: 120, blocksUsed: 4, completedAt: new Date().toISOString() },
        },
        badges: [
          {
            id: "first_login",
            name: "First Login",
            icon: "🚀",
            description: "Began the coding adventure",
            date: new Date().toLocaleDateString(),
          },
        ],
        certificates: [],
        soundEnabled: true,
      },
    };

    // Save demo student if not already present in students list
    let updatedList = [...students];
    if (!updatedList.some((s) => s.id === demoStudent.id)) {
      updatedList.push(demoStudent);
      setStudents(updatedList);
      try {
        localStorage.setItem(STUDENTS_DB_KEY, JSON.stringify(updatedList));
      } catch (e) {}
    }

    setUser({
      id: demoStudent.id,
      name: demoStudent.name,
      username: demoStudent.username,
      email: demoStudent.email,
      grade: demoStudent.grade,
      avatarId: demoStudent.avatarId,
      title: demoStudent.title,
    });
    setIsAuthenticated(true);
    setGameState(demoStudent.gameState);

    try {
      localStorage.setItem(ACTIVE_SESSION_KEY, JSON.stringify(demoStudent));
    } catch (e) {}

    return { success: true, student: demoStudent };
  };

  // Logout Student
  const logoutStudent = () => {
    try {
      localStorage.removeItem(ACTIVE_SESSION_KEY);
    } catch (e) {}
    setUser(DEFAULT_GUEST_USER);
    setIsAuthenticated(false);
    setGameState(DEFAULT_GAME_STATE);
  };

  // Remove ALL student register / login database data
  const clearAllDatabaseData = () => {
    try {
      localStorage.removeItem(STUDENTS_DB_KEY);
      localStorage.removeItem(ACTIVE_SESSION_KEY);
      localStorage.removeItem("codequest_player_state_v1");
      localStorage.removeItem("codequest_player_state_v2");
      localStorage.removeItem("codequest_guest_state_v2");
    } catch (e) {}

    setStudents([]);
    setUser(DEFAULT_GUEST_USER);
    setIsAuthenticated(false);
    setGameState(DEFAULT_GAME_STATE);
  };

  const updateUser = (fields) => {
    const updatedUser = { ...user, ...fields };
    setUser(updatedUser);
    persistCurrentProgress(gameState, updatedUser);
  };

  const completeLevel = (levelId, stars, earnedPoints, blocksUsed) => {
    const levelInfo = LEVELS.find((l) => l.id === levelId);
    const existing = gameState.completedLevels[levelId];
    const isFirstTime = !existing;

    const newCompleted = {
      ...gameState.completedLevels,
      [levelId]: {
        stars: Math.max(stars, existing?.stars || 0),
        score: Math.max(earnedPoints, existing?.score || 0),
        blocksUsed: Math.min(blocksUsed, existing?.blocksUsed || 999),
        completedAt: new Date().toISOString(),
      },
    };

    // Unlock next level
    const nextLevelId = levelId + 1;
    const nextLevelExists = LEVELS.some((l) => l.id === nextLevelId);
    const newUnlocked = [...gameState.unlockedLevels];
    if (nextLevelExists && !newUnlocked.includes(nextLevelId)) {
      newUnlocked.push(nextLevelId);
    }

    // Award badge if applicable
    const newBadges = [...gameState.badges];
    if (levelInfo && !newBadges.some((b) => b.levelId === levelId)) {
      const iconMap = { 1: "⭐", 2: "🧭", 3: "♾️", 4: "💎", 5: "👑" };
      newBadges.push({
        id: `badge_level_${levelId}`,
        levelId,
        name: levelInfo.badge,
        icon: iconMap[levelInfo.worldId] || "⭐",
        description: `Mastered ${levelInfo.stageCode}: ${levelInfo.title}`,
        date: new Date().toLocaleDateString(),
      });
    }

    // Add completion certificate if stage 5 of world is completed
    const newCerts = [...gameState.certificates];
    if (levelInfo && levelInfo.stage === 5 && !newCerts.some((c) => c.worldId === levelInfo.worldId)) {
      newCerts.push({
        id: `cert_world_${levelInfo.worldId}`,
        worldId: levelInfo.worldId,
        levelId,
        worldTitle: levelInfo.world,
        concept: levelInfo.concept,
        date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
      });
    }

    const addedPoints = isFirstTime ? earnedPoints : Math.max(0, earnedPoints - (existing?.score || 0));

    const newGameState = {
      ...gameState,
      points: gameState.points + addedPoints,
      unlockedLevels: newUnlocked,
      completedLevels: newCompleted,
      badges: newBadges,
      certificates: newCerts,
    };

    persistCurrentProgress(newGameState);
  };

  const toggleSound = () => {
    const newGameState = {
      ...gameState,
      soundEnabled: !gameState.soundEnabled,
    };
    persistCurrentProgress(newGameState);
  };

  const resetAllProgress = () => {
    persistCurrentProgress(DEFAULT_GAME_STATE);
  };

  const currentAvatar = AVATARS.find((a) => a.id === user.avatarId) || AVATARS[0];

  return (
    <GameContext.Provider
      value={{
        ...gameState,
        user,
        students,
        isAuthenticated,
        currentAvatar,
        isLoaded,
        registerStudent,
        loginStudent,
        loginDemoStudent,
        logoutStudent,
        clearAllDatabaseData,
        updateUser,
        completeLevel,
        toggleSound,
        resetAllProgress,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) {
    throw new Error("useGame must be used within a GameProvider");
  }
  return ctx;
}
