"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface LoadingScreenProps {
  onComplete: () => void;
}

const BOOT_LOGS = [
  "INITIALIZING PORTFOLIO KERNEL v4.0.26...",
  "CONNECTING NEURAL INTERACTIVE ENGINE...",
  "LOADING DEVELOPER BIOMETRICS [AUTHORIZATION: OK]",
  "INDEXING ADVANCED TECH ARCHITECTURE DB...",
  "ACTIVATING 3D WEBGL GRAPHICS CONSOLE...",
  "BOOTING AI VECTORS AND CHAT ASSISTANT...",
  "PORTFOLIO READY. INJECTING INTERACTION COMPILERS."
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [visibleLogs, setVisibleLogs] = useState<string[]>([]);
  const [logIndex, setLogIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  // 1. Progress Counter Interval
  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Random incremental ticks to feel realistic
        const increment = Math.floor(Math.random() * 8) + 3;
        return Math.min(prev + increment, 100);
      });
    }, 90);

    return () => clearInterval(timer);
  }, []);

  // 2. Logs Sequencer
  useEffect(() => {
    if (logIndex < BOOT_LOGS.length) {
      // Show next log relative to progress milestones
      const targetProgress = (logIndex / BOOT_LOGS.length) * 90;
      if (progress >= targetProgress) {
        setVisibleLogs((prev) => [...prev, BOOT_LOGS[logIndex]]);
        setLogIndex((prev) => prev + 1);
      }
    }
  }, [progress, logIndex]);

  // 3. Completion Trigger
  useEffect(() => {
    if (progress === 100) {
      const completionTimeout = setTimeout(() => {
        setIsFinished(true);
        // Delay onComplete callback for exit animations to finish
        const callbackTimeout = setTimeout(() => {
          onComplete();
        }, 800);
        return () => clearTimeout(callbackTimeout);
      }, 500);

      return () => clearTimeout(completionTimeout);
    }
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          className="fixed inset-0 bg-[#030303] z-[9999] flex flex-col justify-between p-8 md:p-16 font-mono select-none"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}
        >
          {/* Header */}
          <div className="flex justify-between items-center text-xs text-zinc-500 border-b border-zinc-900 pb-4">
            <div>ANTIGRAVITY SYSTEM SHELL</div>
            <div className="animate-pulse">ONLINE</div>
          </div>

          {/* Terminal Boot Log Output */}
          <div className="flex-1 my-8 flex flex-col justify-start overflow-hidden text-left space-y-2 max-w-3xl">
            {visibleLogs.map((log, idx) => (
              <motion.div
                key={idx}
                className="text-xs md:text-sm flex items-start space-x-2"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="text-neon-cyan">[OK]</span>
                <span className="text-zinc-300">{log}</span>
              </motion.div>
            ))}
            {progress < 100 && (
              <motion.div
                className="text-xs md:text-sm text-neon-cyan flex items-center space-x-2"
                animate={{ opacity: [1, 0, 1] }}
                transition={{ repeat: Infinity, duration: 0.8 }}
              >
                <span>&gt;</span>
                <span className="bg-neon-cyan w-2 h-4" />
              </motion.div>
            )}
          </div>

          {/* Progress Bar & Percentage Footer */}
          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div className="space-y-1">
                <div className="text-xs text-zinc-500 uppercase tracking-widest">Neural Boot Sequence</div>
                <div className="text-2xl md:text-4xl font-bold font-sans tracking-tight text-white flex items-baseline">
                  <span>{progress}</span>
                  <span className="text-sm text-neon-cyan ml-1">%</span>
                </div>
              </div>
              <div className="text-xs text-zinc-500">PORT: 443</div>
            </div>

            {/* Glowing Progress bar track */}
            <div className="h-[2px] bg-zinc-900 w-full overflow-hidden relative rounded-full">
              <motion.div
                className="h-full bg-gradient-to-r from-neon-cyan via-neon-indigo to-neon-purple shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                style={{ width: `${progress}%` }}
                transition={{ duration: 0.1 }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
