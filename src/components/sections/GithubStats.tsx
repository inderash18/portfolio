"use client";

import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { GitPullRequest, GitFork, Star, CheckCircle } from "lucide-react";

// Generate randomized mock activity scores representing commit counts (0-4)
const GRID_ROWS = 7;
const GRID_COLS = 22;

export function GithubStats() {
  const [activityGrid, setActivityGrid] = useState<number[][]>([]);

  useEffect(() => {
    // Generate static randomized grids on client to prevent server hydration mismatch
    const grid: number[][] = [];
    for (let r = 0; r < GRID_ROWS; r++) {
      const row: number[] = [];
      for (let c = 0; c < GRID_COLS; c++) {
        // High weight on lower activity, with occasional high peaks
        const rand = Math.random();
        if (rand > 0.85) row.push(4); // Dark emerald
        else if (rand > 0.65) row.push(3); // Medium green
        else if (rand > 0.35) row.push(2); // Light green
        else if (rand > 0.15) row.push(1); // Very light green
        else row.push(0); // Off/Dark zinc
      }
      grid.push(row);
    }
    setActivityGrid(grid);
  }, []);

  const getEmeraldOpacity = (val: number) => {
    switch (val) {
      case 4: return "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.6)]";
      case 3: return "bg-emerald-600/70";
      case 2: return "bg-emerald-700/50";
      case 1: return "bg-emerald-800/35";
      default: return "bg-zinc-900 border border-zinc-950";
    }
  };

  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16 relative">
      
      {/* Background neon ambient shadow */}
      <div className="absolute top-1/2 left-1/3 w-[300px] h-[300px] bg-neon-emerald/5 rounded-full blur-[100px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <GitPullRequest size={11} />
          <span>/SYSTEM_DIRECTORY: GITHUB_TELEMETRY</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Neural Commit <span className="text-gradient-emerald-cyan">Analytics</span>
        </h2>
      </div>

      {/* Bento Stats Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Block 1: Mock GitHub Commit Grid (Span 7) */}
        <motion.div
          className="lg:col-span-7 glass-panel p-6 rounded-2xl flex flex-col justify-between text-left space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-3">
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              CONTRIBUTION_MATRIX [ANNUAL_LOGS]
            </h3>
            <p className="text-xs text-zinc-400 font-sans leading-relaxed">
              Dynamically monitoring code revisions and branch integrations in secure production pipelines.
            </p>
          </div>

          {/* Commit Grid */}
          <div className="flex flex-col items-center justify-center p-4 bg-zinc-950/65 rounded-xl border border-zinc-900 overflow-x-auto">
            <div className="grid gap-1.5 min-w-[360px]" style={{ gridTemplateRows: `repeat(${GRID_ROWS}, minmax(0, 1fr))` }}>
              {activityGrid.map((row, rIdx) => (
                <div key={rIdx} className="flex gap-1.5">
                  {row.map((val, cIdx) => (
                    <motion.div
                      key={cIdx}
                      className={`w-3.5 h-3.5 rounded-sm transition-all duration-300 ${getEmeraldOpacity(val)}`}
                      whileHover={{ scale: 1.25, zIndex: 10 }}
                    />
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* Grid Footer telemetry */}
          <div className="flex justify-between items-center text-[10px] font-mono text-zinc-500 pt-2 border-t border-zinc-900/60">
            <span>2,420 SECURE_COMMITS / YEAR</span>
            <div className="flex items-center space-x-1">
              <span>Less</span>
              <div className="w-2.5 h-2.5 rounded-sm bg-zinc-900 border border-zinc-950" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-800/35" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-700/50" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-600/70" />
              <div className="w-2.5 h-2.5 rounded-sm bg-emerald-500 shadow-[0_0_4px_rgba(16,185,129,0.6)]" />
              <span>More</span>
            </div>
          </div>
        </motion.div>

        {/* Block 2: Top Languages & PR Telemetry (Span 5) */}
        <motion.div
          className="lg:col-span-5 glass-panel p-6 rounded-2xl flex flex-col justify-between text-left space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="space-y-4">
            <h3 className="text-sm font-mono font-bold text-white uppercase tracking-wider">
              LANGUAGE_VECTORS
            </h3>
            
            {/* Language breakdown bars */}
            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>TYPESCRIPT / REACT</span>
                  <span className="text-white">48%</span>
                </div>
                <div className="h-1 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-cyan" style={{ width: "48%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>PYTHON / ML CORE</span>
                  <span className="text-white">35%</span>
                </div>
                <div className="h-1 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-indigo" style={{ width: "35%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>GO / MICROSERVICES</span>
                  <span className="text-white">10%</span>
                </div>
                <div className="h-1 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-purple" style={{ width: "10%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-400">
                  <span>GLSL / SHADERS</span>
                  <span className="text-white">7%</span>
                </div>
                <div className="h-1 bg-zinc-950 rounded-full overflow-hidden">
                  <div className="h-full bg-neon-emerald" style={{ width: "7%" }} />
                </div>
              </div>
            </div>
          </div>

          {/* Quick repo counters */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-900/60 font-mono text-[9px] text-zinc-500">
            <div className="space-y-0.5">
              <span>REPOS stars</span>
              <span className="text-white font-bold flex items-center space-x-0.5">
                <Star size={9} className="text-yellow-500" /> <span>1.8k</span>
              </span>
            </div>
            <div className="space-y-0.5">
              <span>INTEGRATED</span>
              <span className="text-white font-bold flex items-center space-x-0.5">
                <GitPullRequest size={9} className="text-neon-indigo" /> <span>145 PRs</span>
              </span>
            </div>
            <div className="space-y-0.5">
              <span>FORKS</span>
              <span className="text-white font-bold flex items-center space-x-0.5">
                <GitFork size={9} className="text-neon-purple" /> <span>230</span>
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
