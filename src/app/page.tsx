import React from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { TechStack } from "@/components/sections/TechStack";
import { Achievements } from "@/components/sections/Achievements";
import { Certifications } from "@/components/sections/Certifications";
import { GithubStats } from "@/components/sections/GithubStats";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";
import { AIChatDrawer } from "@/components/interactive/AIChatDrawer";

export default function Home() {
  return (
    <>
      {/* Dynamic Header Controls */}
      <Navbar />

      {/* Main Cinematic Scroll Container */}
      <main className="flex-1">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <TechStack />
        <Achievements />
        <Certifications />
        <GithubStats />
        <Contact />
      </main>

      {/* Status Telemetry Footer & AI Assistants */}
      <Footer />
      <AIChatDrawer />
    </>
  );
}
