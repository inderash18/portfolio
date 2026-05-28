"use client";

import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Bot, Terminal, ShieldAlert } from "lucide-react";

const NAV_ITEMS = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Tech Stack", href: "#tech-stack" },
  { name: "Contact", href: "#contact" }
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeItem, setActiveItem] = useState("About");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openAIChat = () => {
    window.dispatchEvent(new CustomEvent("open-ai-chat"));
  };

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 px-4 md:px-8 py-4 ${
        scrolled 
          ? "bg-zinc-950/40 backdrop-blur-xl border-b border-zinc-800/40 shadow-xl" 
          : "bg-transparent"
      }`}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Pulsating Neon Logo */}
        <a href="#" className="flex items-center space-x-2 font-mono group">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-sm font-semibold tracking-wider text-white group-hover:text-neon-cyan transition-colors">
            A.T // <span className="text-neon-cyan">NEURAL</span>
          </span>
        </a>

        {/* Sliding Pill Navigation */}
        <nav className="hidden md:flex items-center space-x-1 glass-panel px-1.5 py-1 rounded-full border border-zinc-800/60 bg-zinc-950/20">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setActiveItem(item.name)}
              className={`relative px-4 py-1.5 text-xs tracking-wide uppercase transition-colors rounded-full ${
                activeItem === item.name 
                  ? "text-white" 
                  : "text-zinc-400 hover:text-zinc-200"
              }`}
            >
              {activeItem === item.name && (
                <motion.div
                  layoutId="activePill"
                  className="absolute inset-0 bg-zinc-800/60 border border-zinc-700/50 shadow-inner rounded-full -z-10"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
              {item.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          <a
            href="#terminal"
            className="p-2 rounded-full border border-zinc-800 bg-zinc-900/60 text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/40 transition-all interactive-hover"
            title="Interactive Shell"
          >
            <Terminal size={16} />
          </a>
          
          <button
            onClick={openAIChat}
            className="flex items-center space-x-1.5 px-4 py-1.5 text-xs font-mono rounded-full border border-neon-cyan/30 bg-neon-cyan/5 text-neon-cyan hover:bg-neon-cyan/15 hover:border-neon-cyan/80 hover:shadow-[0_0_15px_rgba(6,182,212,0.25)] transition-all interactive-hover"
          >
            <Bot size={14} className="animate-pulse" />
            <span>AI CO-PILOT</span>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
