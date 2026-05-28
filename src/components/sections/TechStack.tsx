"use client";

import React from "react";
import { Cpu, Terminal } from "lucide-react";

const STACK_ROW_1 = [
  "Next.js", "React 19", "TypeScript", "Tailwind v4", "Framer Motion", "GSAP", "Three.js", "WebGL", "Lenis Scroll"
];

const STACK_ROW_2 = [
  "Python", "PyTorch", "FastAPI", "Docker", "PostgreSQL", "Redis", "Pinecone", "ChromaDB", "AWS EC2", "GitHub Actions"
];

export function TechStack() {
  const renderMarqueeRow = (items: string[], directionClass: string) => {
    // Duplicate items to ensure continuous infinite loop scrolls
    const doubled = [...items, ...items, ...items];
    
    return (
      <div className="w-full overflow-hidden relative py-3 select-none flex">
        {/* Soft edge masking fade gradients */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-zinc-950 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-zinc-950 to-transparent z-10 pointer-events-none" />

        <div className={`flex space-x-4 min-w-full shrink-0 ${directionClass}`}>
          {doubled.map((item, idx) => (
            <div
              key={item + idx}
              className="px-6 py-3 rounded-xl border border-zinc-800 bg-zinc-900/30 text-xs font-mono font-bold tracking-wider text-zinc-300 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all flex items-center space-x-2 shrink-0 cursor-default"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-neon-cyan/80 shadow-[0_0_6px_rgba(6,182,212,0.8)]" />
              <span>{item.toUpperCase()}</span>
            </div>
          ))}
        </div>
      </div>
    );
  };

  return (
    <section id="tech-stack" className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16 relative overflow-hidden">
      
      {/* Background neon glow ambient shadow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-neon-indigo/5 rounded-full blur-[100px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Cpu size={11} />
          <span>/SYSTEM_DIRECTORY: TECHNOLOGY_CORE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Technology <span className="text-gradient-cyan-indigo">Orchestrations</span>
        </h2>
      </div>

      {/* Marquees Wrap */}
      <div className="space-y-4 max-w-6xl mx-auto">
        {/* Row 1 scrolling left */}
        {renderMarqueeRow(STACK_ROW_1, "animate-marquee")}
        
        {/* Row 2 scrolling right */}
        {renderMarqueeRow(STACK_ROW_2, "animate-marquee-reverse")}
      </div>

      {/* Bottom technical architecture note */}
      <div className="max-w-3xl mx-auto p-4 rounded-xl border border-zinc-900 bg-zinc-950/40 text-center font-mono text-[10px] text-zinc-500">
        <span className="text-neon-cyan font-bold">INFO: </span>
        All system dependencies are dynamically monitored, compiled under strict Node environments, and optimized for sub-100ms render iterations.
      </div>

    </section>
  );
}
