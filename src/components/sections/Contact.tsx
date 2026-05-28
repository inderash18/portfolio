"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, CheckCircle2, ShieldAlert } from "lucide-react";
import confetti from "canvas-confetti";

export function Contact() {
  const [formState, setFormState] = useState({ name: "", email: "", type: "AI Integration", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [success, setSuccess] = useState(false);
  const logEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [logs]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) return;

    setIsSubmitting(true);
    setLogs(["INITIALIZING SOCKET ROUTE...", "ENCRYPTING COMPILATION DATA..."]);

    const delay = (ms: number) => new Promise((res) => setTimeout(res, ms));

    const runSubmission = async () => {
      await delay(700);
      setLogs((prev) => [...prev, "[OK] METADATA HEADER PREPARED."]);
      await delay(900);
      setLogs((prev) => [...prev, "[OK] HANDSHAKE SECURED. ROUTING DATA VECTORS..."]);
      await delay(1200);
      setLogs((prev) => [...prev, "[OK] TRANSMISSION COMPLETED [STATUS: 200 OK]"]);
      await delay(500);

      // Trigger Confetti Explosion
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ["#06b6d4", "#6366f1", "#10b981"]
      });

      setSuccess(true);
      setIsSubmitting(false);
    };

    runSubmission();
  };

  const resetForm = () => {
    setFormState({ name: "", email: "", type: "AI Integration", message: "" });
    setSuccess(false);
    setLogs([]);
  };

  return (
    <section id="contact" className="py-24 px-4 md:px-8 max-w-4xl mx-auto space-y-16 relative">
      
      {/* Background neon ambient shadow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-neon-cyan/5 rounded-full blur-[100px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Mail size={11} />
          <span>/SYSTEM_DIRECTORY: CONTACT_SHELL</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Establish <span className="text-gradient-cyan-indigo">Frequency</span>
        </h2>
      </div>

      <div className="glass-panel rounded-2xl overflow-hidden border border-zinc-800/60 shadow-2xl flex flex-col font-mono text-left select-text relative cursor-default">
        {/* Terminal Header */}
        <div className="bg-zinc-950/80 px-4 py-2.5 border-b border-zinc-900 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/70" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
            <span className="text-[10px] text-zinc-500 uppercase tracking-widest pl-2">route@transmissions</span>
          </div>
          <span className="text-[9px] text-zinc-650">SOCKET_STABLE: 443</span>
        </div>

        {/* Dynamic transition display between Form, Transmission Logs, and Success nodes */}
        <div className="p-6 md:p-8 space-y-6">
          <AnimatePresence mode="wait">
            {success ? (
              // Success Screen
              <motion.div
                key="success"
                className="space-y-6 text-center py-8 flex flex-col items-center justify-center"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5 }}
              >
                <div className="p-3 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-neon-emerald animate-pulse">
                  <CheckCircle2 size={32} />
                </div>
                <div className="space-y-2">
                  <h3 className="text-base font-bold text-white uppercase tracking-wider">Transmission Logged</h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto leading-relaxed font-sans">
                    Alex has received your data packet. Virtual route coordinates have been established. Expect a secure ping shortly.
                  </p>
                </div>
                <button
                  onClick={resetForm}
                  className="px-6 py-2.5 text-xs font-mono border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-white hover:border-zinc-700 rounded-xl transition-all interactive-hover"
                >
                  TRANSMIT_NEW_SOCKET
                </button>
              </motion.div>
            ) : isSubmitting ? (
              // Submission Logs Ticker Screen
              <motion.div
                key="logs"
                className="space-y-4 py-8 font-mono text-xs text-zinc-300 min-h-[220px]"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="space-y-2.5">
                  {logs.map((log, idx) => (
                    <div key={idx} className="flex items-center space-x-2 animate-fade-in">
                      <span className="text-neon-cyan">[SYSTEM]</span>
                      <span>{log}</span>
                    </div>
                  ))}
                  <div className="text-neon-cyan animate-pulse flex items-center space-x-1.5">
                    <span>&gt; PROCESSING PIPELINE PACKETS...</span>
                    <span className="bg-neon-cyan w-2 h-3.5" />
                  </div>
                </div>
                <div ref={logEndRef} />
              </motion.div>
            ) : (
              // Form Sheet Screen
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                className="space-y-5 text-left font-mono text-xs md:text-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name Input */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Client Identification</label>
                    <input
                      required
                      type="text"
                      placeholder="e.g. Satoshi Nakamoto"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-200 placeholder-zinc-700 outline-none focus:border-neon-cyan/50 text-xs"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-1.5">
                    <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Virtual Frequency</label>
                    <input
                      required
                      type="email"
                      placeholder="e.g. satoshi@bitcoin.org"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-200 placeholder-zinc-700 outline-none focus:border-neon-cyan/50 text-xs"
                    />
                  </div>
                </div>

                {/* Dropdown Type Select */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Project Directives</label>
                  <select
                    value={formState.type}
                    onChange={(e) => setFormState({ ...formState, type: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-200 outline-none focus:border-neon-cyan/50 text-xs"
                  >
                    <option value="AI Integration">Neural / AI Orchestration</option>
                    <option value="Full-Stack Dev">Production Full-Stack Application</option>
                    <option value="Creative Web">Creative Coding / 3D Canvas</option>
                    <option value="Other Consultation">Standard Consulting Query</option>
                  </select>
                </div>

                {/* Message Payload Textarea */}
                <div className="space-y-1.5">
                  <label className="text-[10px] text-zinc-500 uppercase tracking-widest">Message Payload</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Details about your system integrations..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-zinc-950/60 border border-zinc-800 text-zinc-200 placeholder-zinc-700 outline-none focus:border-neon-cyan/50 text-xs resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 text-xs font-mono font-bold uppercase tracking-wider text-neon-cyan border border-neon-cyan/35 bg-neon-cyan/5 hover:bg-neon-cyan hover:text-zinc-950 hover:shadow-[0_0_20px_rgba(6,182,212,0.35)] transition-all duration-300 rounded-xl flex items-center justify-center space-x-2 interactive-hover"
                  >
                    <Send size={12} />
                    <span>EXECUTE_CONTACT_ROUTE</span>
                  </button>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
