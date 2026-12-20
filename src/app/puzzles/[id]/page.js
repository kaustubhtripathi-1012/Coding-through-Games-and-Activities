"use client";

import React, { useState, useEffect, useRef } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import confetti from "canvas-confetti";
import { useGame } from "@/context/GameContext";
import { LEVELS } from "@/data/levels";
import { sounds } from "@/utils/soundEffects";
import RobotMascot from "@/components/RobotMascot";
import {
  ArrowLeft,
  Play,
  RotateCcw,
  Trash2,
  Plus,
  ArrowUp,
  RotateCw,
  Repeat,
  Sparkles,
  Star,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Award,
  ChevronRight,
  HelpCircle,
} from "lucide-react";

// Block definitions
const BLOCK_TYPES = {
  move: {
    id: "move",
    label: "Move Forward",
    icon: ArrowUp,
    color: "bg-blue-500 hover:bg-blue-600 text-white border-blue-700",
    description: "Moves the robot 1 step forward in its current facing direction.",
  },
  turn_right: {
    id: "turn_right",
    label: "Turn Right ↻",
    icon: RotateCw,
    color: "bg-amber-500 hover:bg-amber-600 text-white border-amber-700",
    description: "Rotates robot 90 degrees clockwise without changing position.",
  },
  turn_left: {
    id: "turn_left",
    label: "Turn Left ↺",
    icon: RotateCcw,
    color: "bg-amber-500 hover:bg-amber-600 text-white border-amber-700",
    description: "Rotates robot 90 degrees counter-clockwise without changing position.",
  },
  repeat_2: {
    id: "repeat_2",
    label: "Repeat 2x [Move]",
    icon: Repeat,
    color: "bg-purple-600 hover:bg-purple-700 text-white border-purple-800",
    description: "Executes move forward 2 times automatically.",
  },
  repeat_3: {
    id: "repeat_3",
    label: "Repeat 3x [Move]",
    icon: Repeat,
    color: "bg-purple-600 hover:bg-purple-700 text-white border-purple-800",
    description: "Executes move forward 3 times automatically.",
  },
  repeat_4: {
    id: "repeat_4",
    label: "Repeat 4x [Move]",
    icon: Repeat,
    color: "bg-purple-600 hover:bg-purple-700 text-white border-purple-800",
    description: "Executes move forward 4 times automatically.",
  },
};

const DIRECTION_ANGLES = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

export default function PuzzlePage() {
  const params = useParams();
  const router = useRouter();
  const levelId = parseInt(params.id) || 1;

  const { completeLevel, completedLevels, unlockedLevels } = useGame();

  const level = LEVELS.find((l) => l.id === levelId) || LEVELS[0];

  // Game state
  const [program, setProgram] = useState([]);
  const [robotPos, setRobotPos] = useState({ x: level.start.x, y: level.start.y });
  const [robotDir, setRobotDir] = useState(level.start.dir);
  const [collectedBatteries, setCollectedBatteries] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [activeBlockIndex, setActiveBlockIndex] = useState(-1);
  const [executionLog, setExecutionLog] = useState([]);
  const [simulationStatus, setSimulationStatus] = useState("ready"); // 'ready' | 'running' | 'success' | 'collision' | 'out_of_bounds'
  const [statusMessage, setStatusMessage] = useState(level.hint);
  const [showWinModal, setShowWinModal] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [showHintModal, setShowHintModal] = useState(false);

  // Reset puzzle state when level changes
  useEffect(() => {
    resetPuzzle();
  }, [levelId]);

  const resetPuzzle = () => {
    setRobotPos({ x: level.start.x, y: level.start.y });
    setRobotDir(level.start.dir);
    setCollectedBatteries([]);
    setIsRunning(false);
    setActiveBlockIndex(-1);
    setSimulationStatus("ready");
    setStatusMessage(level.hint);
    setShowWinModal(false);
    setExecutionLog([`Ready to run. Program has ${program.length} blocks.`]);
  };

  // Add block to program
  const addBlock = (blockKey) => {
    if (isRunning) return;
    sounds.dropBlock();
    setProgram((prev) => [...prev, { id: `${blockKey}_${Date.now()}_${Math.random()}`, type: blockKey }]);
  };

  // Remove block from program
  const removeBlock = (index) => {
    if (isRunning) return;
    sounds.click();
    setProgram((prev) => prev.filter((_, i) => i !== index));
  };

  // Clear all blocks
  const clearProgram = () => {
    if (isRunning) return;
    sounds.click();
    setProgram([]);
  };

  // Turn direction calculation
  const getNextDir = (current, turn) => {
    const dirs = ["up", "right", "down", "left"];
    let idx = dirs.indexOf(current);
    if (turn === "turn_right") {
      idx = (idx + 1) % 4;
    } else if (turn === "turn_left") {
      idx = (idx + 3) % 4;
    }
    return dirs[idx];
  };

  // Move step calculation
  const getNextPos = (pos, dir) => {
    let { x, y } = pos;
    if (dir === "up") y -= 1;
    if (dir === "down") y += 1;
    if (dir === "left") x -= 1;
    if (dir === "right") x += 1;
    return { x, y };
  };

  // RUN SIMULATION
  const runProgram = async () => {
    if (isRunning || program.length === 0) return;

    resetPuzzle();
    setIsRunning(true);
    setSimulationStatus("running");
    sounds.click();

    let curPos = { x: level.start.x, y: level.start.y };
    let curDir = level.start.dir;
    let localBatteries = [];
    let log = ["Starting execution..."];

    // Helper for async delay
    const delay = (ms) => new Promise((res) => setTimeout(res, ms));

    // Expand repeat blocks into discrete actions for visualization
    const steps = [];
    program.forEach((blk, blkIdx) => {
      if (blk.type === "repeat_2") {
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
      } else if (blk.type === "repeat_3") {
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
      } else if (blk.type === "repeat_4") {
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
        steps.push({ type: "move", parentIdx: blkIdx });
      } else {
        steps.push({ type: blk.type, parentIdx: blkIdx });
      }
    });

    for (let i = 0; i < steps.length; i++) {
      const step = steps[i];
      setActiveBlockIndex(step.parentIdx);

      if (step.type === "turn_right" || step.type === "turn_left") {
        curDir = getNextDir(curDir, step.type);
        setRobotDir(curDir);
        sounds.turn();
        log.push(`Turned ${step.type === "turn_right" ? "Right ↻" : "Left ↺"} to face ${curDir}`);
        setExecutionLog([...log]);
        await delay(500);
      } else if (step.type === "move") {
        const nextPos = getNextPos(curPos, curDir);

        // Check boundary collision
        if (
          nextPos.x < 0 ||
          nextPos.x >= level.gridSize.cols ||
          nextPos.y < 0 ||
          nextPos.y >= level.gridSize.rows
        ) {
          sounds.error();
          setSimulationStatus("out_of_bounds");
          setStatusMessage(`Ouch! Bit hit the outer wall at (${nextPos.x}, ${nextPos.y})!`);
          log.push(`ERROR: Wall collision at (${nextPos.x}, ${nextPos.y})`);
          setExecutionLog([...log]);
          setIsRunning(false);
          setActiveBlockIndex(-1);
          return;
        }

        // Check obstacle collision
        const hitObstacle = level.obstacles.some(
          (obs) => obs.x === nextPos.x && obs.y === nextPos.y
        );
        if (hitObstacle) {
          sounds.error();
          setSimulationStatus("collision");
          setStatusMessage(`Clang! Bit collided with an obstacle at (${nextPos.x}, ${nextPos.y})!`);
          log.push(`ERROR: Obstacle collision at (${nextPos.x}, ${nextPos.y})`);
          setExecutionLog([...log]);
          setIsRunning(false);
          setActiveBlockIndex(-1);
          return;
        }

        // Valid move
        curPos = nextPos;
        setRobotPos({ ...curPos });
        sounds.step();
        log.push(`Moved forward to (${curPos.x}, ${curPos.y})`);

        // Check battery / crystal collection
        const foundBattery = level.batteries.find(
          (b) => b.x === curPos.x && b.y === curPos.y
        );
        if (foundBattery && !localBatteries.some((b) => b.x === curPos.x && b.y === curPos.y)) {
          localBatteries.push(foundBattery);
          setCollectedBatteries([...localBatteries]);
          sounds.collect();
          log.push(`Collected power battery at (${curPos.x}, ${curPos.y})!`);
        }

        setExecutionLog([...log]);
        await delay(500);
      }
    }

    setIsRunning(false);
    setActiveBlockIndex(-1);

    // Check completion condition
    const reachedTarget = curPos.x === level.target.x && curPos.y === level.target.y;
    const collectedAll = localBatteries.length >= level.batteries.length;

    if (reachedTarget && collectedAll) {
      setSimulationStatus("success");
      setStatusMessage("MISSION ACCOMPLISHED! Bit reached the target!");
      sounds.win();

      // Calculate star rating based on blocks count
      let stars = 1;
      if (program.length <= level.optimalBlocks) {
        stars = 3;
      } else if (program.length <= level.optimalBlocks + 2) {
        stars = 2;
      }
      setEarnedStars(stars);

      // Trigger Confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
        });
      } catch (e) {}

      completeLevel(level.id, stars, level.points, program.length);
      setShowWinModal(true);
    } else if (reachedTarget && !collectedAll) {
      sounds.error();
      setSimulationStatus("incomplete");
      setStatusMessage(`You reached the portal, but forgot ${level.batteries.length - localBatteries.length} batteries! Collect all items.`);
    } else {
      sounds.error();
      setSimulationStatus("incomplete");
      setStatusMessage("Program ended, but Bit has not reached the target destination yet. Add more blocks!");
    }
  };

  return (
    <div className="py-6 px-4 sm:px-8 max-w-7xl mx-auto w-full space-y-6">
      {/* TOP HEADER */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 cartoon-card p-4 sm:p-6 bg-white">
        <div className="flex items-center gap-4">
          <Link
            href="/dashboard"
            onClick={() => sounds.click()}
            className="btn-3d btn-gray p-2.5 rounded-xl text-slate-700 flex items-center justify-center"
            title="Back to Worlds Map"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-xs font-black px-2.5 py-0.5 rounded-md bg-blue-100 text-blue-700 uppercase">
                World {level.worldId}: Stage {level.stageCode || `${level.worldId}-${level.stage}`}
              </span>
              <span className="text-xs font-bold text-slate-400">
                Concept: {level.concept}
              </span>
            </div>
            <h1 className="text-2xl font-black text-slate-800 flex items-center gap-2">
              <span>{level.title}</span>
            </h1>
          </div>
        </div>

        {/* World 5-Stage Switcher & Controls */}
        <div className="flex flex-wrap items-center gap-3 self-end sm:self-center">
          {/* Difficulty Level & Meter */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 px-3 rounded-2xl border border-slate-200 text-xs">
            <span className="text-[10px] font-black uppercase text-slate-400">
              Diff:
            </span>
            <span
              className={`font-black px-2 py-0.5 rounded-lg text-[11px] ${
                (level.difficultyLevel || 1) >= 5
                  ? "bg-rose-100 text-rose-700 border border-rose-300"
                  : (level.difficultyLevel || 1) >= 4
                  ? "bg-orange-100 text-orange-700 border border-orange-300"
                  : (level.difficultyLevel || 1) >= 3
                  ? "bg-amber-100 text-amber-800 border border-amber-300"
                  : "bg-emerald-100 text-emerald-800 border border-emerald-300"
              }`}
            >
              {level.difficulty || "Normal"} (Lvl {level.difficultyLevel || 1}/5)
            </span>
            <div
              className="flex items-center gap-0.5"
              title={`Difficulty: Level ${level.difficultyLevel || 1} of 5`}
            >
              {[1, 2, 3, 4, 5].map((pip) => (
                <span
                  key={pip}
                  className={`w-1.5 h-3 rounded-sm ${
                    pip <= (level.difficultyLevel || 1)
                      ? (level.difficultyLevel || 1) >= 5
                        ? "bg-rose-500"
                        : (level.difficultyLevel || 1) >= 4
                        ? "bg-orange-500"
                        : (level.difficultyLevel || 1) >= 3
                        ? "bg-amber-500"
                        : "bg-emerald-500"
                      : "bg-slate-300"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 5 Stages indicator */}
          <div className="flex items-center gap-1 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <span className="text-[10px] font-black uppercase text-slate-400 px-1.5">
              Stages:
            </span>
            {LEVELS.filter((l) => l.worldId === level.worldId).map((stg) => {
              const isCurrent = stg.id === level.id;
              const isUnl = unlockedLevels ? unlockedLevels.includes(stg.id) : true;
              const isComp = completedLevels ? !!completedLevels[stg.id] : false;

              return (
                <Link
                  key={stg.id}
                  href={isUnl ? `/puzzles/${stg.id}` : "#"}
                  onClick={(e) => {
                    if (!isUnl) e.preventDefault();
                    else sounds.click();
                  }}
                  title={`Stage ${stg.stageCode}: ${stg.title} • Diff: ${stg.difficulty}${
                    isComp ? " (Completed ★)" : isUnl ? " (Unlocked)" : " (Locked)"
                  }`}
                  className={`w-7 h-7 rounded-lg text-xs font-black flex items-center justify-center transition-all ${
                    isCurrent
                      ? "bg-blue-600 text-white shadow-sm ring-2 ring-blue-400"
                      : isComp
                      ? "bg-amber-100 text-amber-900 border border-amber-300 hover:bg-amber-200"
                      : isUnl
                      ? "bg-white text-slate-700 hover:bg-blue-50 border border-slate-200"
                      : "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300"
                  }`}
                >
                  {stg.stage}
                </Link>
              );
            })}
          </div>

          <div className="bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600">
            Blocks: <span className="font-black text-blue-600">{program.length}</span>
            <span className="text-slate-400"> / Optimal: {level.optimalBlocks}</span>
          </div>

          <button
            onClick={() => setShowHintModal(true)}
            className="btn-3d btn-amber px-3 py-1.5 text-xs font-black flex items-center gap-1.5 text-slate-900"
          >
            <HelpCircle className="w-4 h-4" />
            <span>Hint</span>
          </button>
        </div>
      </div>

      {/* MISSION & DIFFICULTY ESCALATION BANNER */}
      <div className="cartoon-card p-4 bg-gradient-to-r from-blue-50 via-indigo-50 to-purple-50 border-2 border-blue-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-black text-blue-700 uppercase tracking-wider text-[11px] bg-blue-100 px-2 py-0.5 rounded-md">
            Stage Mission:
          </span>
          <span className="font-medium text-slate-700">{level.description}</span>
        </div>
        {level.difficultyChange && (
          <div className="flex items-center gap-2 self-start sm:self-auto bg-white/90 border border-amber-300 px-3 py-1.5 rounded-xl shadow-sm text-slate-700 shrink-0">
            <span className="font-black text-amber-700 flex items-center gap-1">
              <span>📈 Difficulty Step:</span>
            </span>
            <span className="font-semibold text-[11px] text-slate-600">
              {level.difficultyChange}
            </span>
          </div>
        )}
      </div>

      {/* MAIN WORKSTATION GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN: BLOCK PALETTE & PROGRAM AREA */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          {/* BLOCK PALETTE */}
          <div className="cartoon-card p-5 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-slate-700 uppercase tracking-wider flex items-center gap-2">
                <Plus className="w-4 h-4 text-blue-600" />
                <span>Code Blocks Palette</span>
              </h2>
              <span className="text-xs text-slate-400 font-bold">
                Click to add to sequence
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {level.allowedBlocks.map((blockKey) => {
                const blk = BLOCK_TYPES[blockKey];
                if (!blk) return null;
                const Icon = blk.icon;
                return (
                  <button
                    key={blockKey}
                    onClick={() => addBlock(blockKey)}
                    disabled={isRunning}
                    className={`btn-3d px-3 py-3 rounded-xl font-mono text-xs font-bold flex items-center gap-2 shadow-cartoon-sm border-b-4 transition-all text-left ${blk.color} ${
                      isRunning ? "opacity-50 cursor-not-allowed" : ""
                    }`}
                  >
                    <Icon className="w-4 h-4 flex-shrink-0" />
                    <span className="truncate">{blk.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ACTIVE PROGRAM (SLOT LIST) */}
          <div className="cartoon-card p-5 bg-white flex flex-col flex-grow space-y-4 min-h-[380px]">
            <div className="flex items-center justify-between border-b pb-3 border-slate-100">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                  Program Sequence ({program.length})
                </h2>
              </div>

              <button
                onClick={clearProgram}
                disabled={isRunning || program.length === 0}
                className="text-xs font-bold text-rose-500 hover:text-rose-700 flex items-center gap-1 disabled:opacity-40"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            </div>

            {/* List of placed blocks */}
            <div className="flex-grow space-y-2 overflow-y-auto max-h-[320px] pr-1">
              {program.length === 0 ? (
                <div className="h-full min-h-[180px] border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center p-6 text-center text-slate-400 space-y-2 bg-slate-50/50">
                  <div className="text-3xl">🧱</div>
                  <div className="font-bold text-sm text-slate-500">
                    Your code sequence is empty!
                  </div>
                  <div className="text-xs max-w-xs">
                    Click buttons from the palette above to build Bit&apos;s step-by-step instructions.
                  </div>
                </div>
              ) : (
                program.map((item, index) => {
                  const blk = BLOCK_TYPES[item.type];
                  if (!blk) return null;
                  const Icon = blk.icon;
                  const isActive = activeBlockIndex === index;

                  return (
                    <div
                      key={item.id}
                      className={`flex items-center justify-between px-3.5 py-2.5 rounded-xl border-2 font-mono text-xs font-bold transition-all ${
                        isActive
                          ? "bg-amber-100 border-amber-500 ring-4 ring-amber-300 scale-[1.02] shadow-md"
                          : "bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-800"
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="w-5 text-center text-slate-400 font-sans text-xs">
                          {index + 1}.
                        </span>
                        <div className={`p-1 rounded-lg text-white ${blk.color.split(" ")[0]}`}>
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span>{blk.label}</span>
                      </div>

                      <button
                        onClick={() => removeBlock(index)}
                        disabled={isRunning}
                        title="Remove Block"
                        className="text-slate-400 hover:text-rose-500 p-1 rounded-lg hover:bg-white transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* ACTION RUN CONTROLS */}
            <div className="pt-2 flex items-center gap-3">
              <button
                onClick={runProgram}
                disabled={isRunning || program.length === 0}
                className="btn-3d btn-green flex-1 py-4 text-white font-black text-base flex items-center justify-center gap-2 shadow-cartoon disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <Play className="w-5 h-5 fill-white" />
                <span>{isRunning ? "Running Code..." : "Run Code (Start)"}</span>
              </button>

              <button
                onClick={resetPuzzle}
                disabled={isRunning}
                className="btn-3d btn-gray px-4 py-4 rounded-2xl text-slate-700 font-extrabold flex items-center justify-center gap-1.5"
                title="Reset Robot Position"
              >
                <RotateCcw className="w-5 h-5" />
                <span className="hidden sm:inline">Reset</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: LIVE SIMULATION MAZE */}
        <div className="lg:col-span-6 flex flex-col gap-6">
          <div className="cartoon-card p-6 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-lg">🗺️</span>
                <h2 className="text-sm font-black text-slate-800 uppercase tracking-wider">
                  Live Maze Simulation
                </h2>
              </div>

              {/* Status pill */}
              <span
                className={`text-xs font-bold px-3 py-1 rounded-full ${
                  simulationStatus === "success"
                    ? "bg-emerald-100 text-emerald-700"
                    : simulationStatus === "collision" || simulationStatus === "out_of_bounds"
                    ? "bg-rose-100 text-rose-700"
                    : simulationStatus === "running"
                    ? "bg-blue-100 text-blue-700 animate-pulse"
                    : "bg-slate-100 text-slate-600"
                }`}
              >
                {simulationStatus === "success"
                  ? "✓ Solved!"
                  : simulationStatus === "collision"
                  ? "Collision!"
                  : simulationStatus === "out_of_bounds"
                  ? "Hit Wall!"
                  : simulationStatus === "running"
                  ? "Executing..."
                  : "Ready"}
              </span>
            </div>

            {/* THE MAZE GRID CANVAS */}
            <div className="bg-slate-900 p-4 rounded-3xl border-4 border-slate-800 shadow-inner flex items-center justify-center">
              <div
                className="grid gap-2 w-full max-w-[420px] aspect-square"
                style={{
                  gridTemplateColumns: `repeat(${level.gridSize.cols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${level.gridSize.rows}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: level.gridSize.rows }).map((_, r) =>
                  Array.from({ length: level.gridSize.cols }).map((_, c) => {
                    const isRobot = robotPos.x === c && robotPos.y === r;
                    const isTarget = level.target.x === c && level.target.y === r;
                    const isObstacle = level.obstacles.some((o) => o.x === c && o.y === r);
                    const battery = level.batteries.find((b) => b.x === c && b.y === r);
                    const isCollected =
                      battery &&
                      collectedBatteries.some((cb) => cb.x === c && cb.y === r);

                    return (
                      <div
                        key={`${r}-${c}`}
                        className={`relative rounded-xl border flex items-center justify-center text-xs font-mono transition-all ${
                          isObstacle
                            ? "bg-slate-800 border-slate-700 shadow-sm"
                            : (r + c) % 2 === 0
                            ? "bg-slate-800/40 border-slate-800/60"
                            : "bg-slate-800/20 border-slate-800/40"
                        }`}
                      >
                        {/* Obstacle rendering */}
                        {isObstacle && (
                          <div className="text-xl sm:text-2xl select-none" title="Obstacle">
                            {level.id === 5 ? "⚡" : "⚙️"}
                          </div>
                        )}

                        {/* Battery rendering */}
                        {battery && !isCollected && (
                          <div
                            className="text-xl sm:text-2xl pulse-target select-none"
                            title="Collect Battery"
                          >
                            🔋
                          </div>
                        )}

                        {/* Target rendering */}
                        {isTarget && (
                          <div
                            className="absolute inset-1 rounded-lg border-2 border-dashed border-emerald-400/80 bg-emerald-500/20 flex items-center justify-center text-xl sm:text-2xl select-none animate-pulse"
                            title="Target Destination"
                          >
                            ⚡
                          </div>
                        )}

                        {/* Robot rendering */}
                        {isRobot && (
                          <div
                            className="absolute z-20 transition-all duration-300 transform select-none"
                            style={{
                              transform: `rotate(${DIRECTION_ANGLES[robotDir]}deg)`,
                            }}
                          >
                            <div className="w-10 h-10 rounded-xl bg-blue-500 border-2 border-white shadow-lg flex items-center justify-center text-2xl relative">
                              {simulationStatus === "collision" || simulationStatus === "out_of_bounds"
                                ? "💥"
                                : simulationStatus === "success"
                                ? "🎉"
                                : "🤖"}
                              {/* Direction pointer nose */}
                              <div className="absolute -right-1 top-1/2 -translate-y-1/2 w-2 h-2 bg-amber-400 rotate-45 border border-white" />
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            </div>

            {/* MASCOT SPEECH & HINT STATUS */}
            <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-200">
              <RobotMascot
                mood={
                  simulationStatus === "success"
                    ? "excited"
                    : simulationStatus === "collision" || simulationStatus === "out_of_bounds"
                    ? "glitch"
                    : isRunning
                    ? "thinking"
                    : "happy"
                }
                message={statusMessage}
              />
            </div>

            {/* CONSOLE / EXECUTION LOG */}
            <div className="p-3 bg-slate-900 rounded-xl border border-slate-800 text-[11px] font-mono text-slate-300 max-h-28 overflow-y-auto space-y-1">
              <div className="text-slate-500 font-bold border-b border-slate-800 pb-1">
                // System Diagnostics Console:
              </div>
              {executionLog.map((line, i) => (
                <div key={i} className="leading-tight">
                  &gt; {line}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* HINT MODAL */}
      {showHintModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="cartoon-card max-w-md w-full p-6 bg-white space-y-4 shadow-2xl border-4 border-amber-400">
            <div className="flex items-center gap-3 text-amber-600 font-black text-xl">
              <Sparkles className="w-6 h-6" />
              <span>Bit&apos;s Hint & Secret Tip</span>
            </div>
            <p className="text-slate-700 text-sm font-medium leading-relaxed">
              {level.hint}
            </p>
            <div className="p-3 bg-slate-50 rounded-xl font-mono text-xs text-slate-600 border border-slate-200">
              Optimal solution uses <span className="font-bold text-blue-600">{level.optimalBlocks} blocks</span>.
            </div>
            <button
              onClick={() => setShowHintModal(false)}
              className="btn-3d btn-amber w-full py-3 font-extrabold text-sm text-slate-900"
            >
              Got it, let me try!
            </button>
          </div>
        </div>
      )}

      {/* VICTORY MODAL */}
      {showWinModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="cartoon-card max-w-lg w-full p-8 bg-white space-y-6 text-center shadow-2xl border-4 border-emerald-400 relative overflow-hidden">
            {/* Celebration Icon */}
            <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-tr from-amber-400 to-yellow-300 flex items-center justify-center text-5xl shadow-cartoon border-4 border-amber-500 animate-bounce">
              🏆
            </div>

            <div className="space-y-1">
              <span className="text-xs font-black uppercase text-emerald-600 tracking-widest">
                Level Complete!
              </span>
              <h2 className="text-3xl font-black text-slate-900">
                Spectacular Job, Coder!
              </h2>
              <p className="text-slate-500 text-sm font-medium">
                You successfully navigated Bit through {level.title}!
              </p>
            </div>

            {/* Stars */}
            <div className="flex items-center justify-center gap-3">
              {[1, 2, 3].map((starIdx) => (
                <div
                  key={starIdx}
                  className={`p-3 rounded-2xl border-2 transition-transform ${
                    starIdx <= earnedStars
                      ? "bg-amber-100 border-amber-400 text-amber-500 scale-110 shadow-cartoon-sm"
                      : "bg-slate-100 border-slate-200 text-slate-300"
                  }`}
                >
                  <Star
                    className={`w-8 h-8 ${
                      starIdx <= earnedStars ? "fill-amber-400" : ""
                    }`}
                  />
                </div>
              ))}
            </div>

            {/* Reward Summary */}
            <div className="grid grid-cols-2 gap-3 bg-slate-50 p-4 rounded-2xl border-2 border-slate-200 font-bold text-xs">
              <div className="space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Points Earned</div>
                <div className="text-xl font-black text-amber-600">+{level.points} pts</div>
              </div>
              <div className="space-y-1">
                <div className="text-slate-400 uppercase text-[10px]">Blocks Used</div>
                <div className="text-xl font-black text-blue-600">
                  {program.length} / {level.optimalBlocks}
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="space-y-3 pt-2">
              {(() => {
                const nextLevel = LEVELS.find((l) => l.id === level.id + 1);
                const isWorldComplete = level.stage === 5;
                const isGrandFinale = level.id === 25;

                if (isGrandFinale) {
                  return (
                    <Link
                      href="/certificates"
                      onClick={() => sounds.click()}
                      className="btn-3d btn-purple w-full py-4 text-white font-black text-base flex items-center justify-center gap-2 shadow-cartoon"
                    >
                      <Award className="w-5 h-5" />
                      <span>Claim Grand World Champion Certificate!</span>
                    </Link>
                  );
                }

                if (isWorldComplete && nextLevel) {
                  return (
                    <div className="space-y-2">
                      <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-center text-xs font-bold text-amber-800">
                        🏆 You completed all 5 stages of {level.world}!
                      </div>
                      <Link
                        href={`/puzzles/${nextLevel.id}`}
                        onClick={() => sounds.click()}
                        className="btn-3d btn-green w-full py-3.5 text-white font-black text-sm flex items-center justify-center gap-2 shadow-cartoon"
                      >
                        <span>Unlock {nextLevel.world} (Stage {nextLevel.stageCode})</span>
                        <ChevronRight className="w-5 h-5" />
                      </Link>
                      <Link
                        href="/certificates"
                        onClick={() => sounds.click()}
                        className="btn-3d btn-purple w-full py-2.5 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-cartoon"
                      >
                        <Award className="w-4 h-4" />
                        <span>View World Certificate</span>
                      </Link>
                    </div>
                  );
                }

                if (nextLevel) {
                  return (
                    <Link
                      href={`/puzzles/${nextLevel.id}`}
                      onClick={() => sounds.click()}
                      className="btn-3d btn-green w-full py-4 text-white font-black text-base flex items-center justify-center gap-2 shadow-cartoon"
                    >
                      <span>Next Stage ({nextLevel.stageCode}: {nextLevel.title})</span>
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  );
                }

                return null;
              })()}

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    sounds.click();
                    setShowWinModal(false);
                  }}
                  className="btn-3d btn-gray flex-1 py-3 text-xs font-bold text-slate-700"
                >
                  Play Again
                </button>
                <Link
                  href="/dashboard"
                  onClick={() => sounds.click()}
                  className="btn-3d btn-blue flex-1 py-3 text-xs font-bold text-white text-center"
                >
                  World Map
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
