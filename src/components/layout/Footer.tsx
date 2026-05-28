"use client";

import React, { useEffect, useState } from "react";
import { Server, Wifi, Cpu, Thermometer } from "lucide-react";
import { GithubIcon, LinkedinIcon, TwitterIcon } from "@/components/ui/Icons";

export function Footer() {
  const [latency, setLatency] = useState(24);
  const [cpuLoad, setCpuLoad] = useState(8.4);
  const [currentTime, setCurrentTime] = useState("");

  // 1. Dynamic telemetry fluctuations
  useEffect(() => {
    const telemetryInterval = setInterval(() => {
      setLatency((prev) => Math.max(12, Math.min(60, prev + Math.floor(Math.random() * 7) - 3)));
      setCpuLoad((prev) => Math.max(4.2, Math.min(22.8, +(prev + (Math.random() * 2 - 1)).toFixed(1))));
    }, 3000);

    return () => clearInterval(telemetryInterval);
  }, []);

  // 2. Dynamic Clock
  useEffect(() => {
    const updateTime = () => {
      const date = new Date();
      setCurrentTime(date.toLocaleTimeString("en-US", { hour12: false }));
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);
    return () => clearInterval(clockInterval);
  }, []);

  return (
    <footer className="border-t border-zinc-900 bg-zinc-950/80 backdrop-blur-md relative z-10 py-12 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Profile Bio summary */}
        <div className="space-y-4 md:col-span-2">
          <div className="font-mono text-sm font-semibold tracking-wider text-white">
            ALEX THORNE // <span className="text-neon-cyan">ENGINEER</span>
          </div>
          <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
            Architecting next-generation intelligent full-stack platforms and creative 3D interfaces. Merging deep learning with user-centric development.
          </p>
          <div className="flex space-x-3">
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all interactive-hover"
            >
              <GithubIcon size={14} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all interactive-hover"
            >
              <LinkedinIcon size={14} />
            </a>
            <a
              href="https://twitter.com"
              target="_blank"
              rel="noreferrer"
              className="p-2 rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 transition-all interactive-hover"
            >
              <TwitterIcon size={14} />
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="text-xs font-mono text-zinc-500 uppercase tracking-widest mb-4">Core Directory</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li><a href="#about" className="hover:text-neon-cyan transition-colors">/about</a></li>
            <li><a href="#experience" className="hover:text-neon-cyan transition-colors">/experience</a></li>
            <li><a href="#projects" className="hover:text-neon-cyan transition-colors">/projects</a></li>
            <li><a href="#terminal" className="hover:text-neon-cyan transition-colors">/terminal-shell</a></li>
          </ul>
        </div>

        {/* Live system telemetries */}
        <div className="glass-panel p-4 rounded-xl border border-zinc-800/40 bg-zinc-950/40 space-y-4">
          <h4 className="text-xs font-mono text-neon-cyan flex items-center space-x-1.5">
            <Server size={12} className="animate-pulse" />
            <span>CORE STATUS : ONLINE</span>
          </h4>
          
          <div className="space-y-2 font-mono text-[10px] text-zinc-400">
            <div className="flex justify-between items-center">
              <span className="flex items-center space-x-1"><Wifi size={10} /> <span>LATENCY</span></span>
              <span className="text-white">{latency} ms</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center space-x-1"><Cpu size={10} /> <span>NEURAL LOAD</span></span>
              <span className="text-white">{cpuLoad} %</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="flex items-center space-x-1"><Thermometer size={10} /> <span>CORE TEMP</span></span>
              <span className="text-white">38°C</span>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-zinc-900 text-zinc-500">
              <span>LOCAL_CLK</span>
              <span className="text-neon-cyan font-bold">{currentTime || "00:00:00"}</span>
            </div>
          </div>
        </div>

      </div>

      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="text-[10px] font-mono text-zinc-600">
          © {new Date().getFullYear()} ALEX THORNE. ALL RIGHT VECTOR PROTOCOLS SECURED.
        </div>
        <div className="text-[10px] font-mono text-zinc-600">
          BUILT WITH NEXT.JS 16 // TAILWIND v4 // GL-WEBGL
        </div>
      </div>
    </footer>
  );
}
