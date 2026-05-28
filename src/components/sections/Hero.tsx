"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Terminal, ChevronDown, Cpu, Sparkles, Code2 } from "lucide-react";

const ROLES = [
  "FULL-STACK ENGINEER",
  "AI SYSTEMS ARCHITECT",
  "CREATIVE DEVELOPER",
  "WEBGL VISUALIST"
];

export function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3000);
    return () => clearInterval(roleTimer);
  }, []);

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("open-ai-chat"));
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-8 py-20 overflow-hidden text-center">
      {/* Radial glow background shadows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] md:w-[600px] h-[350px] md:h-[600px] bg-neon-cyan/5 rounded-full blur-[80px] md:blur-[120px] -z-10 animate-pulse-glow" />
      <div className="absolute bottom-1/4 left-1/3 w-[300px] h-[300px] bg-neon-indigo/5 rounded-full blur-[70px] -z-10 animate-pulse-glow" style={{ animationDelay: "1.5s" }} />

      <div className="max-w-5xl mx-auto flex flex-col items-center space-y-8 relative z-10">
        
        {/* Top tech insignia */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex items-center space-x-1.5 px-3 py-1 text-[10px] font-mono rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 uppercase tracking-widest"
        >
          <Cpu size={11} className="text-neon-cyan animate-pulse" />
          <span>NEURAL_NODE_CONNECTION: ACTIVE</span>
        </motion.div>

        {/* Large Cinematic Title */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-4xl sm:text-6xl md:text-7xl font-black font-sans tracking-tight leading-[1.05] text-white uppercase max-w-4xl"
          >
            Engineering the Next Generation of <span className="text-gradient-cyan-indigo">Intelligence</span>
          </motion.h1>

          {/* Dynamic Role Text Ticker */}
          <div className="h-8 md:h-12 flex items-center justify-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={roleIndex}
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="text-xs md:text-sm font-mono text-neon-cyan font-bold tracking-[0.25em] uppercase flex items-center space-x-2"
              >
                <Sparkles size={12} className="animate-spin-slow" />
                <span>{ROLES[roleIndex]}</span>
                <Sparkles size={12} className="animate-spin-slow" />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Short Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs sm:text-sm md:text-base text-zinc-400 max-w-xl leading-relaxed font-sans"
        >
          Welcome to the creative terminal. Architecting clean developer systems and custom neural tools for standard production-grade performance.
        </motion.p>

        {/* Orbit Avatar module */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.5, ease: "easeOut" }}
          className="relative w-28 h-28 md:w-36 md:h-36 flex items-center justify-center my-6"
        >
          {/* Glowing orbit concentric circles */}
          <div className="absolute inset-0 border border-zinc-800 rounded-full animate-spin" style={{ animationDuration: "12s" }} />
          <div className="absolute -inset-2.5 border border-dashed border-neon-cyan/20 rounded-full animate-spin" style={{ animationDuration: "20s", animationDirection: "reverse" }} />
          <div className="absolute -inset-5 border border-zinc-900/60 rounded-full animate-spin" style={{ animationDuration: "35s" }} />

          {/* Central neon badge grid */}
          <div className="relative w-20 h-20 md:w-28 md:h-28 rounded-full bg-gradient-to-tr from-zinc-950 via-zinc-900 to-zinc-950 border border-zinc-800 flex items-center justify-center overflow-hidden shadow-2xl">
            <div className="absolute inset-1 rounded-full bg-black/60 backdrop-blur-md flex flex-col items-center justify-center space-y-1">
              <Code2 size={24} className="text-neon-cyan" />
              <span className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">A.T // SHELL</span>
            </div>
            {/* Subtle scanning neon laser line */}
            <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-neon-cyan to-transparent animate-bounce w-full" style={{ animationDuration: "4s" }} />
          </div>

          {/* Floating mini stack node icons */}
          <div className="absolute top-0 -left-2 bg-zinc-900/80 border border-zinc-800 p-1.5 rounded-full text-neon-cyan shadow-lg animate-float">
            <Cpu size={10} />
          </div>
          <div className="absolute -bottom-1 -right-2 bg-zinc-900/80 border border-zinc-800 p-1.5 rounded-full text-neon-purple shadow-lg animate-float" style={{ animationDelay: "2s" }}>
            <Terminal size={10} />
          </div>
        </motion.div>

        {/* Action Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <a
            href="#projects"
            className="w-48 px-6 py-3 text-xs font-mono uppercase tracking-wider text-black font-bold bg-white hover:bg-neon-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.4)] border border-white hover:border-neon-cyan transition-all rounded-full"
          >
            INSPECT PROJECTS
          </a>
          <button
            onClick={openAIChat}
            className="w-48 px-6 py-3 text-xs font-mono uppercase tracking-wider text-neon-cyan border border-neon-cyan/40 bg-neon-cyan/5 hover:bg-neon-cyan/15 hover:border-neon-cyan hover:shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all rounded-full flex items-center justify-center space-x-2"
          >
            <Bot size={14} className="animate-pulse" />
            <span>LAUNCH CO-PILOT</span>
          </button>
        </motion.div>
      </div>

      {/* Downward Mouse Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-10 flex flex-col items-center space-y-1 z-10"
      >
        <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest">SCROLL_DOWN</span>
        <ChevronDown size={14} className="text-zinc-500 animate-bounce" />
      </motion.div>
    </section>
  );
}
