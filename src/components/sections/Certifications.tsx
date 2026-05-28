"use client";

import React from "react";
import { motion } from "framer-motion";
import { Award, ShieldAlert, Sparkles, CheckCircle2 } from "lucide-react";

interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  verifyCode: string;
  iconColor: string;
}

const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    title: "AWS Solutions Architect",
    issuer: "Amazon Web Services",
    date: "2024",
    verifyCode: "AWS-AR-9923B",
    iconColor: "text-orange-400 border-orange-500/20"
  },
  {
    title: "TensorFlow Developer Certificate",
    issuer: "Google / TensorFlow Core Team",
    date: "2023",
    verifyCode: "GGL-TF-5509D",
    iconColor: "text-amber-500 border-amber-500/20"
  },
  {
    title: "Deep Learning Specialization",
    issuer: "DeepLearning.AI / Coursera",
    date: "2023",
    verifyCode: "DLAI-DL-3882E",
    iconColor: "text-neon-cyan border-neon-cyan/20"
  },
  {
    title: "Generative AI Developer Elite",
    issuer: "Neural Alliance Partner",
    date: "2024",
    verifyCode: "NEUR-GEN-1044A",
    iconColor: "text-neon-purple border-neon-purple/20"
  }
];

export function Certifications() {
  return (
    <section className="py-24 px-4 md:px-8 max-w-7xl mx-auto space-y-16 relative">
      
      {/* Background glow shadow */}
      <div className="absolute top-1/2 left-0 w-[250px] h-[250px] bg-neon-cyan/5 rounded-full blur-[80px] -z-10 animate-pulse-glow" />

      {/* Section Header */}
      <div className="space-y-2 text-left">
        <div className="text-[10px] font-mono text-neon-cyan uppercase tracking-widest flex items-center space-x-1.5">
          <Award size={11} />
          <span>/SYSTEM_DIRECTORY: CERTIFICATIONS_DECK</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-black tracking-tight text-white uppercase">
          Verified <span className="text-gradient-sunset">Credentials</span>
        </h2>
      </div>

      {/* Grid deck */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
        {CERTIFICATIONS_DATA.map((cert, idx) => (
          <motion.div
            key={cert.title}
            className="glass-panel p-6 rounded-2xl flex flex-col justify-between space-y-6 border border-zinc-800/40 relative overflow-hidden group"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Background scanner line */}
            <div className="absolute top-0 bottom-0 left-0 w-[2px] bg-gradient-to-b from-neon-cyan via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

            <div className="space-y-4">
              {/* Header verification node */}
              <div className="flex justify-between items-center">
                <div className="p-1.5 rounded-lg bg-zinc-900 border border-zinc-800/60 text-neon-cyan">
                  <CheckCircle2 size={14} className="text-neon-emerald animate-pulse" />
                </div>
                <span className="text-[8px] font-mono text-zinc-600 tracking-wider">VERIFIED_SECURE</span>
              </div>

              {/* Title issuer */}
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-white font-sans group-hover:text-neon-cyan transition-colors min-h-[40px] flex items-center">
                  {cert.title}
                </h4>
                <p className="text-[11px] text-zinc-400 font-mono flex items-center space-x-1">
                  <span>{cert.issuer}</span>
                </p>
              </div>
            </div>

            {/* Verification telemetry codes */}
            <div className="pt-4 border-t border-zinc-900/60 font-mono text-[9px] text-zinc-500 space-y-1">
              <div className="flex justify-between">
                <span>VERIFY_KEY:</span>
                <span className="text-white font-bold">{cert.verifyCode}</span>
              </div>
              <div className="flex justify-between">
                <span>SECURED_ON:</span>
                <span>{cert.date} // DEC</span>
              </div>
            </div>

          </motion.div>
        ))}
      </div>
    </section>
  );
}
