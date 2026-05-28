"use client";

import React, { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import { FolderGit2, ExternalLink, Cpu, Heart, Sparkles, Star, Zap } from "lucide-react";
import { GithubIcon } from "@/components/ui/Icons";

interface ProjectItem {
  title: string;
  category: string;
  description: string;
  tech: string[];
  github: string;
  demo: string;
  stats: { label: string; value: string }[];
  accentColor: string; // Tailwind glow border color style helper
}

const FEATURED_PROJECTS: ProjectItem[] = [
  {
    title: "Neural Core Agent",
    category: "AUTONOMOUS SYSTEM",
    description: "Intelligent execution agent with LangChain routing, semantic DB sync, sandboxed code execution shells, and dynamic tool binding.",
    tech: ["Next.js", "FastAPI", "LangChain", "Pinecone", "Docker"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "Accuracy", value: "98.4%" },
      { label: "Latency", value: "85ms" },
      { label: "Stars", value: "1.4k" }
    ],
    accentColor: "group-hover:border-cyan-500/50"
  },
  {
    title: "WebGL Quantum Engine",
    category: "CREATIVE 3D ENGINE",
    description: "High-performance interactive 3D particle simulation fluid simulator rendering 2 million floating coordinates with custom GLSL shaders.",
    tech: ["Three.js", "GLSL Shaders", "React 19", "GSAP", "Vite"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "FPS", value: "60.0" },
      { label: "Particles", value: "2M+" },
      { label: "Vertices", value: "Buffer" }
    ],
    accentColor: "group-hover:border-indigo-500/50"
  },
  {
    title: "BentoFlow Workspace",
    category: "WORKSPACE PLATFORM",
    description: "Fully responsive glassmorphic dashboard panel compiling reactive drag-and-drop widgets, micro-telemetry feeds, and grid panels.",
    tech: ["React", "Tailwind v4", "Framer Motion", "Dnd-Kit"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "Widgets", value: "40+" },
      { label: "Bundle", value: "22KB" },
      { label: "UX Rating", value: "99.8" }
    ],
    accentColor: "group-hover:border-purple-500/50"
  }
];

const AI_PROJECTS: ProjectItem[] = [
  {
    title: "Cognitive RAG Pipeline",
    category: "KNOWLEDGE GRAPH",
    description: "High-speed document vector parser and knowledge graph chunk model utilizing semantic overlap metrics and automated embedding loops.",
    tech: ["Python", "PyTorch", "FastAPI", "ChromaDB", "LlamaIndex"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "Parse Rate", value: "500/s" },
      { label: "Precision", value: "96.5%" },
      { label: "Sync Speed", value: "Realtime" }
    ],
    accentColor: "group-hover:border-emerald-500/50"
  },
  {
    title: "VisionPulse Classifier",
    category: "COMPUTER VISION",
    description: "Real-time edge camera video object recognition and boundary tracking model running optimized YOLO algorithms locally on client runtimes.",
    tech: ["TypeScript", "ONNX Runtime", "WebRTC", "Canvas API"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "FPS Rate", value: "45.0" },
      { label: "Inference", value: "18ms" },
      { label: "AP Score", value: "94.2" }
    ],
    accentColor: "group-hover:border-cyan-500/50"
  },
  {
    title: "Synthetic Agent Cluster",
    category: "MULTI-AGENT ENGINE",
    description: "Sandboxed simulation grid allowing up to 12 autonomous neural bots to converse, compile code, execute scripts, and complete tasks.",
    tech: ["Node.js", "Docker", "Express", "OpenAI SDK", "Redis"],
    github: "https://github.com",
    demo: "https://github.com",
    stats: [
      { label: "Agent Count", value: "12 Node" },
      { label: "Success Rate", value: "99.1%" },
      { label: "Task Queue", value: "Active" }
    ],
    accentColor: "group-hover:border-purple-500/50"
  }
];

export function Projects() {
  
  // Dynamic spotlight tracker mouse coordinator
  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    card.style.setProperty("--mouse-x", `${x}px`);
    card.style.setProperty("--mouse-y", `${y}px`);
  };

  const renderProjectGrid = (title: string, subtitleIcon: React.ReactNode, subLabel: string, items: ProjectItem[]) => (
    <div className="space-y-12">
      {/* Sub-Section Title */}
      <div className="flex items-center space-x-2.5 pb-2 border-b border-zinc-900">
        <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800/40 text-neon-cyan">
          {subtitleIcon}
        </div>
        <h3 className="text-sm font-mono font-bold tracking-wider text-zinc-400 uppercase">
          {subLabel}
        </h3>
      </div>

      {/* Responsive Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {items.map((project, idx) => (
          <motion.div
            key={project.title}
            className={`glow-card-container glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-6 group cursor-default transition-all duration-500 border border-zinc-800/50 ${project.accentColor}`}
            onMouseMove={handleMouseMove}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Dynamic CSS Spotlight glow behind cursor */}
            <div className="glow-card-glow" />

            <div className="space-y-4 relative z-10">
              {/* Category & Link Controls */}
              <div className="flex justify-between items-center">
                <span className="text-[9px] font-mono text-neon-cyan font-bold tracking-widest bg-neon-cyan/5 px-2.5 py-0.5 rounded-md border border-neon-cyan/15">
                  {project.category}
                </span>
                
                <div className="flex items-center space-x-2">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-md border border-zinc-850 hover:border-zinc-700 bg-zinc-900/60 text-zinc-400 hover:text-white transition-all interactive-hover"
                  >
                    <GithubIcon size={12} />
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="p-1.5 rounded-md border border-neon-cyan/20 hover:border-neon-cyan/50 bg-neon-cyan/5 text-neon-cyan hover:bg-neon-cyan/10 transition-all interactive-hover"
                  >
                    <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {/* Title & description */}
              <div className="space-y-1.5">
                <h4 className="text-base font-bold text-white font-sans group-hover:text-neon-cyan transition-colors">
                  {project.title}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-sans min-h-[50px]">
                  {project.description}
                </p>
              </div>

              {/* Stack tags */}
              <div className="flex flex-wrap gap-1">
                {project.tech.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md border border-zinc-900 bg-zinc-950 text-[8px] font-mono text-zinc-500 uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Performance/Metric Telemetry values */}
            <div className="grid grid-cols-3 gap-2 pt-4 border-t border-zinc-900/60 font-mono text-[9px] text-zinc-500 relative z-10">
              {project.stats.map((stat) => (
                <div key={stat.label} className="space-y-0.5">
                  <span className="block uppercase tracking-wider">{stat.label}</span>
                  <span className="text-white font-bold flex items-center space-x-0.5">
                    {stat.label.toLowerCase() === "stars" && <Star size={8} className="text-yellow-500/80 fill-yellow-500/20" />}
                    {stat.label.toLowerCase() === "latency" && <Zap size={8} className="text-neon-cyan" />}
                    <span>{stat.value}</span>
                  </span>
                </div>
              ))}
            </div>

          </motion.div>
        ))}
      </div>
    </div>
  );

  return (
    <section id="projects" className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-24 relative">
      
      {/* Background neon ambient shadow */}
      <div className="absolute bottom-1/3 left-0 w-[350px] h-[350px] bg-neon-cyan/5 rounded-full blur-[100px] -z-10 animate-pulse-glow" style={{ animationDelay: "1s" }} />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <FolderGit2 size={11} />
          <span>/SYSTEM_DIRECTORY: PROJECTS_CATALOG</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Engineering <span className="text-gradient-cyan-indigo">Showcases</span>
        </h2>
      </div>

      {/* Subsection 1: Featured Web Systems */}
      {renderProjectGrid(
        "Featured Systems",
        <Sparkles size={14} />,
        "01. FULL-STACK PRODUCTION SYSTEMS",
        FEATURED_PROJECTS
      )}

      {/* Subsection 2: Specialized Neural Intelligence Engines */}
      {renderProjectGrid(
        "Neural Systems",
        <Cpu size={14} />,
        "02. NEURAL INTELLIGENCE ENGINES",
        AI_PROJECTS
      )}

    </section>
  );
}
