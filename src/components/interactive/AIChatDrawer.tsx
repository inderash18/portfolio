"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, X, Send, Sparkles } from "lucide-react";

interface Message {
  sender: "user" | "bot";
  text: string;
  isStreaming?: boolean;
}

const PRESET_QUERIES = [
  { label: "Who is Alex Thorne?", answer: "Alex Thorne is a Full-Stack Developer and AI Systems Engineer specializing in highly interactive 3D WebGL user interfaces, custom React layouts, and autonomous multi-agent pipelines." },
  { label: "Check Core Skillset", answer: "His primary expertise spans TypeScript (Next.js, Node.js), Python (FastAPI, PyTorch), custom raw WebGL/Three.js, Framer Motion creative styling, and deploying RAG structures with Vector databases." },
  { label: "AI Projects Spotlight", answer: "Featured systems include: 1) Neural Core Agent: autonomous task executor with LLM tool routing; 2) Cognitive RAG Engine: highly parallelized vector doc parser; 3) VisualNet-3D: immersive nodal canvas." },
  { label: "Availability for Hire?", answer: "Yes! Alex is currently open to selective consulting contracts, deep learning integrations, and creative creative-coding collaborations. Shoot an email to alex@thorne.dev!" }
];

export function AIChatDrawer() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Greetings, guest. I am an AI replica of Alex Thorne's cognitive shell. Ask me anything about his credentials, active stack, or availability."
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  // 1. Listen for global open-ai-chat event
  useEffect(() => {
    const handleOpenChat = () => {
      setIsOpen(true);
    };

    window.addEventListener("open-ai-chat", handleOpenChat);
    return () => window.removeEventListener("open-ai-chat", handleOpenChat);
  }, []);

  // 2. Auto scroll thread
  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const simulateBotReply = (userText: string, fullAnswer: string) => {
    setIsTyping(true);
    
    // Add user message immediately
    setMessages((prev) => [...prev, { sender: "user", text: userText }]);

    setTimeout(() => {
      setIsTyping(false);
      
      // Typewriter streaming effect
      let currentLength = 0;
      setMessages((prev) => [...prev, { sender: "bot", text: "", isStreaming: true }]);

      const streamTimer = setInterval(() => {
        currentLength += 4; // Type 4 characters at a time
        if (currentLength >= fullAnswer.length) {
          clearInterval(streamTimer);
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last && last.sender === "bot") {
              last.text = fullAnswer;
              last.isStreaming = false;
            }
            return next;
          });
        } else {
          setMessages((prev) => {
            const next = [...prev];
            const last = next[next.length - 1];
            if (last && last.sender === "bot") {
              last.text = fullAnswer.slice(0, currentLength);
            }
            return next;
          });
        }
      }, 25);
    }, 800);
  };

  const handleSendText = () => {
    if (!inputVal.trim()) return;
    const txt = inputVal.trim();
    setInputVal("");

    // Scan if matches preset queries
    const match = PRESET_QUERIES.find(
      (q) => q.label.toLowerCase().includes(txt.toLowerCase()) || txt.toLowerCase().includes(q.label.toLowerCase())
    );

    const answer = match 
      ? match.answer 
      : `Cognitive replica updated. Logged query: "${txt}". I have alerted Alex of your interest. He will get back to you shortly! Or, write to alex@thorne.dev directly.`;
    
    simulateBotReply(txt, answer);
  };

  const handlePresetClick = (label: string, answer: string) => {
    simulateBotReply(label, answer);
  };

  return (
    <>
      {/* Floating pulsing neural node action button */}
      <div className="fixed bottom-6 right-6 z-30">
        <button
          onClick={() => setIsOpen(true)}
          className="relative flex h-14 w-14 items-center justify-center rounded-full bg-zinc-950 border border-neon-cyan/40 text-neon-cyan hover:border-neon-cyan shadow-[0_0_20px_rgba(6,182,212,0.2)] hover:shadow-[0_0_30px_rgba(6,182,212,0.45)] transition-all duration-300 group interactive-hover"
        >
          {/* Pulsating background ring */}
          <span className="absolute inset-0 rounded-full bg-neon-cyan/10 animate-ping pointer-events-none" />
          <Bot size={22} className="group-hover:scale-110 transition-transform duration-300" />
        </button>
      </div>

      {/* Slide-out side drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Dark Backdrop overlay */}
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[49] pointer-events-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Glass Drawer Panel */}
            <motion.div
              className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-zinc-950/80 backdrop-blur-2xl border-l border-zinc-800/60 shadow-2xl z-50 flex flex-col pointer-events-auto"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 220 }}
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-zinc-900 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-1.5 rounded-lg bg-neon-cyan/10 border border-neon-cyan/35 text-neon-cyan">
                    <Sparkles size={16} className="animate-spin-slow" />
                  </div>
                  <div>
                    <h3 className="text-xs font-mono font-bold text-white uppercase tracking-wider">REPLICA_NODE_v4</h3>
                    <p className="text-[10px] text-zinc-500 font-mono flex items-center space-x-1">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>COGNITIVE CORE SYNCED</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded-full hover:bg-zinc-900 text-zinc-400 hover:text-white transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Chat Thread Area */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 scrollbar-none flex flex-col">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex flex-col max-w-[85%] ${
                      msg.sender === "user" ? "self-end items-end" : "self-start items-start"
                    }`}
                  >
                    <div
                      className={`p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === "user"
                          ? "bg-neon-cyan/10 border border-neon-cyan/25 text-zinc-100 rounded-br-none"
                          : "bg-zinc-900/60 border border-zinc-800/40 text-zinc-300 rounded-bl-none shadow-sm"
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex space-x-1.5 p-3 rounded-2xl bg-zinc-900/30 border border-zinc-900 self-start max-w-[80%] rounded-bl-none">
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-zinc-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                )}
                <div ref={scrollRef} />
              </div>

              {/* Drawer Footer controls */}
              <div className="p-4 border-t border-zinc-900 bg-zinc-950/40 space-y-4">
                {/* Preset quick queries */}
                <div className="flex flex-wrap gap-1.5">
                  {PRESET_QUERIES.map((q) => (
                    <button
                      key={q.label}
                      onClick={() => handlePresetClick(q.label, q.answer)}
                      className="px-2.5 py-1 text-[10px] rounded-full border border-zinc-800 bg-zinc-900/40 text-zinc-400 hover:text-neon-cyan hover:border-neon-cyan/45 hover:bg-neon-cyan/5 transition-all font-mono"
                    >
                      {q.label}
                    </button>
                  ))}
                </div>

                {/* Text entry field */}
                <div className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={inputVal}
                    onChange={(e) => setInputVal(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendText()}
                    placeholder="Type custom inquiry..."
                    className="flex-1 px-3.5 py-2 text-xs rounded-xl bg-zinc-900/50 border border-zinc-800 text-zinc-100 placeholder-zinc-600 outline-none focus:border-neon-cyan/50"
                  />
                  <button
                    onClick={handleSendText}
                    className="p-2 rounded-xl bg-neon-cyan/15 border border-neon-cyan/35 text-neon-cyan hover:bg-neon-cyan hover:text-zinc-950 transition-all shadow-[0_0_10px_rgba(6,182,212,0.1)]"
                  >
                    <Send size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
