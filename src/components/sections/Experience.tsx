"use client";

import React from "react";
import { motion } from "framer-motion";
import { Briefcase, Calendar, Building, Sparkles } from "lucide-react";

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  description: string;
  bullets: string[];
  tech: string[];
}

const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Lead AI & Full-Stack Architect",
    company: "Cognitive Labs",
    period: "2024 - PRESENT",
    description: "Leading development of production-grade autonomous agent systems, semantic search nodes, and low-latency full-stack applications.",
    bullets: [
      "Designed and deployed a multi-agent routing node that processed over 10M chat executions monthly with sub-100ms routing decisions.",
      "Rebuilt the primary web console using Next.js 15 App Router and Tailwind CSS, reducing initial bundle sizes by 32%.",
      "Integrated vector cache structures using Redis and Pinecone, boosting RAG pipeline responsiveness by 40%."
    ],
    tech: ["Next.js", "TypeScript", "FastAPI", "Pinecone", "LangChain", "Docker"]
  },
  {
    role: "Senior Creative Web Engineer",
    company: "Quantum Soft",
    period: "2022 - 2024",
    description: "Architected creative client dashboards, advanced 3D WebGL visualizations, and real-time operational telemetry modules.",
    bullets: [
      "Engineered an interactive 3D particle visualization tool using raw Three.js shaders that displayed complex fluid datasets at 60 FPS.",
      "Orchestrated complex scroll-driven visual transitions using GSAP and Lenis, earning Awwwards Honorable Mention honors.",
      "Mentored 4 junior developers on advanced React hooks, class structures, and performance optimizations."
    ],
    tech: ["React", "Three.js", "GSAP", "Lenis", "Framer Motion", "Sass"]
  },
  {
    role: "Full-Stack Developer",
    company: "ByteForce Systems",
    period: "2020 - 2022",
    description: "Maintained robust backend Express databases, custom relational data models, and high-performance React engines.",
    bullets: [
      "Constructed a high-throughput REST API processing 5,000 requests/sec with Node.js and PostgreSQL cluster replication.",
      "Optimized query structures and database indexing, decreasing SQL bottleneck speeds by 55%.",
      "Implemented fully automated GitHub Actions CI/CD pipelines deploying directly to AWS EC2 nodes."
    ],
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "AWS", "GitHub Actions"]
  }
];

export function Experience() {
  return (
    <section id="experience" className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16 relative">
      {/* Background neon ambient shadow */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[300px] h-[300px] bg-neon-purple/5 rounded-full blur-[90px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Briefcase size={11} />
          <span>/SYSTEM_DIRECTORY: EXPERIENCE_TIMELINE</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Professional <span className="text-gradient-sunset">Chronology</span>
        </h2>
      </div>

      {/* Timeline Layout */}
      <div className="relative border-l border-zinc-800/80 md:ml-32 ml-4 space-y-12 py-4">
        
        {/* Animated Connecting Timeline Path Bar */}
        <div className="absolute top-0 bottom-0 left-0 w-[1px] bg-gradient-to-b from-neon-cyan via-neon-indigo to-zinc-900 -z-10" />

        {EXPERIENCE_DATA.map((exp, idx) => (
          <motion.div
            key={exp.role + idx}
            className="relative pl-8 md:pl-12 text-left group"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Glowing timeline node anchor */}
            <span className="absolute -left-[5px] top-1.5 flex h-2.5 w-2.5 items-center justify-center">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-neon-cyan/40 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-neon-cyan shadow-[0_0_8px_rgba(6,182,212,0.8)] group-hover:bg-neon-purple group-hover:shadow-[0_0_8px_rgba(168,85,247,0.8)] transition-all"></span>
            </span>

            {/* Time Stamp Badge - Floating left on larger viewports */}
            <div className="md:absolute md:-left-32 md:top-1.5 md:w-24 text-[10px] font-mono text-neon-cyan md:text-right font-bold tracking-widest">
              {exp.period}
            </div>

            {/* Glass Experience Card */}
            <div className="glass-panel p-6 rounded-2xl space-y-4">
              
              {/* Card Title Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-zinc-900/60 pb-3">
                <div>
                  <h3 className="text-base md:text-lg font-bold text-white font-sans">{exp.role}</h3>
                  <div className="flex items-center space-x-1.5 text-xs text-zinc-400 font-mono mt-0.5">
                    <Building size={11} className="text-neon-indigo" />
                    <span>{exp.company}</span>
                  </div>
                </div>
                
                {/* Secondary dynamic timestamp badge for mobile viewport */}
                <div className="md:hidden flex items-center space-x-1 text-[10px] font-mono text-neon-cyan font-bold">
                  <Calendar size={10} />
                  <span>{exp.period}</span>
                </div>
              </div>

              {/* Description */}
              <p className="text-xs text-zinc-300 leading-relaxed font-sans">{exp.description}</p>

              {/* Achievement Bullets */}
              <ul className="space-y-2 text-[11px] md:text-xs text-zinc-400 font-sans list-none pl-0">
                {exp.bullets.map((bullet, bIdx) => (
                  <li key={bIdx} className="flex items-start space-x-2">
                    <span className="text-neon-cyan font-mono font-bold mt-0.5 flex-shrink-0">//</span>
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-900/40">
                {exp.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md border border-zinc-800 bg-zinc-900/40 text-[9px] font-mono text-zinc-400 uppercase hover:text-neon-cyan hover:border-neon-cyan/40 transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>

            </div>

          </motion.div>
        ))}

      </div>
    </section>
  );
}
