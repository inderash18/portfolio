"use client";

import React from "react";
import { motion } from "framer-motion";
import { User, MapPin, Briefcase, Award } from "lucide-react";
import { CodeTerminal } from "../interactive/CodeTerminal";

export function About() {
  return (
    <section id="about" className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Section Headline */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <User size={11} />
          <span>/SYSTEM_DIRECTORY: ABOUT_ME</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Deciphering the <span className="text-gradient-emerald-cyan">Developer</span>
        </h2>
      </div>

      {/* Bento Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Block 1: Story Narrative (Span 7) */}
        <motion.div
          className="lg:col-span-7 glass-panel p-6 md:p-8 rounded-2xl flex flex-col justify-between text-left space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="space-y-4">
            <h3 className="text-lg font-mono font-bold text-white uppercase">Biometrics & Synthesis</h3>
            <p className="text-sm text-zinc-300 leading-relaxed font-sans">
              I am a creative technologist who sits at the convergence of full-stack engineering and neural computing. Over the past 5+ years, I have architected systems ranging from visual 3D asset loaders to parallel data ingest channels and autonomous agent frameworks.
            </p>
            <p className="text-sm text-zinc-400 leading-relaxed font-sans">
              My engineering approach prioritizes absolute clean components, optimized WebGL execution, minimal latency protocols, and ultra-fluid micro-animations. I believe a portfolio should feel like an active, breathing terminal console.
            </p>
          </div>
          
          {/* Quick telemetry tiles */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-zinc-900/60 font-mono text-[10px]">
            <div className="space-y-1">
              <span className="text-zinc-500 block">COORDINATES</span>
              <span className="text-white flex items-center space-x-1">
                <MapPin size={10} className="text-neon-cyan" /> <span>SF / LONDON</span>
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-zinc-500 block">EXPERIENCE</span>
              <span className="text-white flex items-center space-x-1">
                <Briefcase size={10} className="text-neon-indigo" /> <span>5+ YEARS</span>
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-zinc-500 block">SYSTEM_BUILD</span>
              <span className="text-white flex items-center space-x-1">
                <Award size={10} className="text-neon-purple" /> <span>STABLE_v4</span>
              </span>
            </div>
            <div className="space-y-1">
              <span className="text-zinc-500 block">AI_SYNC</span>
              <span className="text-neon-emerald font-bold animate-pulse">OPTIMIZED</span>
            </div>
          </div>
        </motion.div>

        {/* Block 2: Telemetry Data Dashboard (Span 5) */}
        <motion.div
          className="lg:col-span-5 glass-panel p-6 rounded-2xl flex flex-col justify-between text-left space-y-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="space-y-4">
            <h3 className="text-lg font-mono font-bold text-white uppercase">System Matrix Metrics</h3>
            <div className="space-y-3 font-mono text-xs">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-500">
                  <span>NEURAL INTEGRATION</span>
                  <span>95%</span>
                </div>
                <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-cyan to-neon-indigo rounded-full" style={{ width: "95%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-500">
                  <span>FULL-STACK CONVECTIVES</span>
                  <span>98%</span>
                </div>
                <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-indigo to-neon-purple rounded-full" style={{ width: "98%" }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-zinc-500">
                  <span>WEBGL RENDER LATENCY</span>
                  <span>&lt; 3.2ms</span>
                </div>
                <div className="h-1 bg-zinc-900 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan rounded-full" style={{ width: "92%" }} />
                </div>
              </div>
            </div>
          </div>
          
          <div className="p-4 rounded-xl border border-zinc-900/60 bg-zinc-950/60 font-mono text-[10px] text-zinc-400 space-y-1.5">
            <p className="text-white font-bold">&gt; CORE OPERATIONAL PHILOSOPHY:</p>
            <p>&quot;Write modules such that they compile asynchronously without bottlenecking primary layout canvases. Maintain absolute micro-UX control.&quot;</p>
          </div>
        </motion.div>

        {/* Block 3: Embedded Terminal Console (Span 12) */}
        <motion.div
          className="lg:col-span-12 col-span-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <CodeTerminal />
        </motion.div>

      </div>
    </section>
  );
}
