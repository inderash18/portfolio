"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export function CustomCursor() {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  // Position of core dot
  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  // Smooth springs for outer ring
  const springConfig = { damping: 25, stiffness: 250, mass: 0.5 };
  const ringX = useSpring(cursorX, springConfig);
  const ringY = useSpring(cursorY, springConfig);

  useEffect(() => {
    // Enable custom cursor styles class on body (which hides default cursor)
    document.documentElement.classList.add("custom-cursor-active");

    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    const handleMouseEnter = () => {
      setIsVisible(true);
    };

    const handleMouseDown = () => {
      setIsClicking(true);
    };

    const handleMouseUp = () => {
      setIsClicking(false);
    };

    // Scan if mouse is over interactive nodes
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const checkInteractive = (el: HTMLElement | null): boolean => {
        if (!el) return false;
        const tagName = el.tagName.toLowerCase();
        const role = el.getAttribute("role");
        const isClickable =
          tagName === "a" ||
          tagName === "button" ||
          tagName === "input" ||
          tagName === "textarea" ||
          role === "button" ||
          role === "link" ||
          el.classList.contains("interactive-hover");
        
        if (isClickable) return true;
        return checkInteractive(el.parentElement);
      };

      setIsHovered(checkInteractive(target));
    };

    window.addEventListener("mousemove", moveCursor);
    document.addEventListener("mouseleave", handleMouseLeave);
    document.addEventListener("mouseenter", handleMouseEnter);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mouseup", handleMouseUp);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      document.documentElement.classList.remove("custom-cursor-active");
      window.removeEventListener("mousemove", moveCursor);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [cursorX, cursorY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* Outer Spring Ring */}
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-neon-cyan/80 pointer-events-none z-50 mix-blend-screen"
        style={{
          x: ringX,
          y: ringY,
          translateX: "-50%",
          translateY: "-50%",
          width: isHovered ? 52 : isClicking ? 20 : 32,
          height: isHovered ? 52 : isClicking ? 20 : 32,
          backgroundColor: isHovered ? "rgba(6, 182, 212, 0.08)" : "transparent",
          borderColor: isHovered ? "#06b6d4" : isClicking ? "#10b981" : "rgba(6, 182, 212, 0.6)",
        }}
        animate={{
          boxShadow: isHovered 
            ? "0 0 15px rgba(6, 182, 212, 0.4)" 
            : "0 0 0px rgba(0,0,0,0)",
        }}
      />
      {/* Central Laser Point */}
      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-neon-cyan pointer-events-none z-50 mix-blend-screen"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: "-50%",
          translateY: "-50%",
        }}
        animate={{
          scale: isClicking ? 0.8 : isHovered ? 1.5 : 1,
          backgroundColor: isClicking ? "#10b981" : isHovered ? "#a855f7" : "#06b6d4",
        }}
      />
    </>
  );
}
