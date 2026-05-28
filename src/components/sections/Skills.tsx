"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sliders, Cpu, Layout, HardDrive, Terminal } from "lucide-react";

interface SkillItem {
  name: string;
  level: number; // 0-100
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: SkillItem[];
}

const SKILLS_DATA: SkillCategory[] = [
  {
    title: "AI & Neural Engineering",
    icon: <Cpu size={16} className="text-neon-cyan" />,
    skills: [
      { name: "LLMs / Agentic Workflows", level: 96 },
      { name: "Vector Databases & RAG", level: 92 },
      { name: "PyTorch & Deep Learning", level: 85 },
      { name: "LangChain / LlamaIndex", level: 94 }
    ]
  },
  {
    title: "Creative Front-End",
    icon: <Layout size={16} className="text-neon-indigo" />,
    skills: [
      { name: "React 19 & Next.js 16/15", level: 98 },
      { name: "Tailwind CSS v4 & Styling", level: 95 },
      { name: "WebGL / Three.js Canvas", level: 88 },
      { name: "GSAP / Framer Motion", level: 94 }
    ]
  },
  {
    title: "Server & Databases",
    icon: <HardDrive size={16} className="text-neon-purple" />,
    skills: [
      { name: "Node.js / Express Engines", level: 95 },
      { name: "Python / FastAPI Systems", level: 90 },
      { name: "PostgreSQL & Redis Cache", level: 88 },
      { name: "RESTful & GraphQL Protocols", level: 92 }
    ]
  },
  {
    title: "DevOps & Operations",
    icon: <Terminal size={16} className="text-neon-emerald" />,
    skills: [
      { name: "Docker & Containerisation", level: 88 },
      { name: "CI / CD Pipelines (GitHub Actions)", level: 90 },
      { name: "AWS / Google Cloud Platforms", level: 85 },
      { name: "Vercel / Linux Administration", level: 92 }
    ]
  }
];

export function Skills() {
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] as const }
    }
  };

  return (
    <section id="skills" className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16">
      
      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Sliders size={11} />
          <span>/SYSTEM_DIRECTORY: SKILLS_INDEX</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Technical <span className="text-gradient-cyan-indigo">Competencies</span>
        </h2>
      </div>

      {/* Grid of categories */}
      <motion.div
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
      >
        {SKILLS_DATA.map((category, idx) => (
          <motion.div
            key={category.title}
            className="glass-panel p-6 rounded-2xl text-left space-y-6 flex flex-col justify-between"
            variants={cardVariants}
          >
            {/* Category header */}
            <div className="flex items-center space-x-3 pb-4 border-b border-zinc-900/60">
              <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800/40">
                {category.icon}
              </div>
              <h3 className="text-sm font-mono font-bold tracking-wider text-white uppercase">
                {category.title}
              </h3>
            </div>

            {/* List of skills */}
            <div className="space-y-5 flex-1">
              {category.skills.map((skill) => (
                <div key={skill.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono text-zinc-400">
                    <span className="hover:text-neon-cyan transition-colors">{skill.name}</span>
                    <span className="text-zinc-500">{skill.level}%</span>
                  </div>
                  
                  {/* Glowing custom slider track */}
                  <div className="h-1.5 bg-zinc-950 border border-zinc-900/60 rounded-full overflow-hidden relative">
                    <motion.div
                      className="h-full bg-gradient-to-r from-neon-cyan via-neon-indigo to-neon-purple rounded-full shadow-[0_0_10px_rgba(6,182,212,0.3)]"
                      initial={{ width: 0 }}
                      whileInView={{ width: `${skill.level}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
