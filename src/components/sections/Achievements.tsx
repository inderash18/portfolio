"use client";

import React, { useEffect, useState, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Trophy, Code, Cpu, ShieldCheck, Heart } from "lucide-react";

interface TickerProps {
  value: number;
  suffix?: string;
}

// Numerical ticker component counting up dynamically on viewport entry
function AnimatedCounter({ value, suffix = "" }: TickerProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(countRef, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!inView) return;

    let start = 0;
    const end = value;
    const duration = 2000; // 2 seconds ticking duration
    const stepTime = Math.max(Math.floor(duration / end), 15);
    
    const timer = setInterval(() => {
      start += Math.ceil(end / 80); // Speed up tick scaling
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [value, inView]);

  return (
    <span ref={countRef}>
      {count}
      {suffix}
    </span>
  );
}

interface AchievementItem {
  icon: React.ReactNode;
  value: number;
  suffix: string;
  label: string;
  detail: string;
}

const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    icon: <Trophy size={16} className="text-yellow-500" />,
    value: 3,
    suffix: "",
    label: "HACKATHONS WON",
    detail: "First-place awards in state-level deep learning and automated agent web design competitions."
  },
  {
    icon: <Code size={16} className="text-neon-indigo" />,
    value: 150,
    suffix: "+",
    label: "PULL REQUESTS",
    detail: "Active open-source contributions to tools like LangChain, FastAPI, and creative visual libraries."
  },
  {
    icon: <Cpu size={16} className="text-neon-purple" />,
    value: 12,
    suffix: "",
    label: "AI SYSTEMS DEPLOYED",
    detail: "Autonomous agent routing tools, document summarization systems, and real-time bounding vision models."
  },
  {
    icon: <ShieldCheck size={16} className="text-neon-emerald" />,
    value: 99,
    suffix: ".8%",
    label: "Uptime Protocol",
    detail: "Maintained server operational stability metrics across global containerised service grids."
  }
];

export function Achievements() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16 relative">
      {/* Background glow shadow */}
      <div className="absolute top-1/3 right-1/4 w-[300px] h-[300px] bg-neon-purple/5 rounded-full blur-[90px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Trophy size={11} />
          <span>/SYSTEM_DIRECTORY: ACHIEVEMENTS_LOG</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Key System <span className="text-gradient-emerald-cyan">Spotlights</span>
        </h2>
      </div>

      {/* Bento Grid layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {ACHIEVEMENTS_DATA.map((ach, idx) => (
          <motion.div
            key={ach.label}
            className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-4 border border-zinc-800/40"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Header info */}
            <div className="flex justify-between items-center">
              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-850">
                {ach.icon}
              </div>
              <span className="text-[9px] font-mono text-zinc-600">SECURE_LOG</span>
            </div>

            {/* Numerical counter */}
            <div className="space-y-1 pt-2">
              <div className="text-3xl md:text-4xl font-extrabold font-mono text-white flex items-baseline">
                <AnimatedCounter value={ach.value} suffix={ach.suffix} />
              </div>
              <div className="text-[10px] font-mono text-neon-cyan tracking-wider font-bold uppercase">
                {ach.label}
              </div>
            </div>

            {/* Paragraph detail */}
            <p className="text-[11px] text-zinc-400 leading-relaxed font-sans pt-2 border-t border-zinc-900/60">
              {ach.detail}
            </p>

          </motion.div>
        ))}
      </div>
    </section>
  );
}
