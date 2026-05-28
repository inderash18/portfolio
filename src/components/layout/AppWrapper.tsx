"use client";

import React, { useEffect, useState } from "react";
import Lenis from "lenis";
import { motion, AnimatePresence } from "framer-motion";
import { LoadingScreen } from "./LoadingScreen";
import { CustomCursor } from "../interactive/CustomCursor";
import { ThreeCanvas } from "../ambient/ThreeCanvas";
import { ScrollProgress } from "../ambient/ScrollProgress";
import { NoiseOverlay } from "../ambient/NoiseOverlay";

export function AppWrapper({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);

  // 1. Initialise Lenis smooth scroll
  useEffect(() => {
    if (loading) return;

    const lenis = new Lenis({
      duration: 1.4,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Easing curve
      wheelMultiplier: 1.1,
      touchMultiplier: 1.2,
    });

    const raf = (time: number) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen key="bootloader" onComplete={() => setLoading(false)} />
        ) : (
          <motion.div
            key="maincontent"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="relative min-h-screen flex flex-col"
          >
            {/* Ambient Background & Scroll Trackers */}
            <ThreeCanvas />
            <NoiseOverlay />
            <ScrollProgress />
            <CustomCursor />

            {/* Layout Contents */}
            <div className="flex-1 flex flex-col relative z-10">
              {children}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
