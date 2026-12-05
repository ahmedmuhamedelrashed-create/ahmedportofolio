"use client";

import React, { useState } from "react";
import { Intro } from "@/components/Intro";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { ClientWebsites } from "@/components/ClientWebsites";
import { Roadmap } from "@/components/Roadmap";
import { Services } from "@/components/Services";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { ResumeModal } from "@/components/ResumeModal";
import { motion, AnimatePresence } from "framer-motion";

export default function PortfolioPage() {
  const [introCompleted, setIntroCompleted] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="relative min-h-screen bg-[#050816] text-[#f3f4f6] selection:bg-primary/30 selection:text-white">
      
      {/* Three.js Intro Sequence */}
      <Intro onComplete={() => setIntroCompleted(true)} />

      {/* Main Portfolio Grid */}
      <AnimatePresence>
        {introCompleted && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="flex flex-col min-h-screen"
          >
            {/* Navigation Floating capsule */}
            <Navigation onOpenResume={() => setResumeOpen(true)} />

            {/* Core Page Grid */}
            <main className="flex-grow">
              <Hero onOpenResume={() => setResumeOpen(true)} />
              <About />
              <Skills />
              <Projects />
              <ClientWebsites />
              <Roadmap />
              <Services />
              <Contact />
            </main>

            {/* Futuristic Footer */}
            <Footer />

            {/* Interactive Tabbed HUD CV Modal */}
            <ResumeModal isOpen={resumeOpen} onClose={() => setResumeOpen(false)} />
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
