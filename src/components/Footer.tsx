"use client";

import React from "react";
import { Mail, ArrowUp } from "lucide-react";
import { Github } from "@/components/icons";
import { useTheme } from "@/context/ThemeContext";

export const Footer: React.FC = () => {
  const { mode } = useTheme();

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#02040a] border-t border-white/5 pt-20 pb-8 overflow-hidden">
      
      {/* Animated Digital SVG Waves */}
      <div className="absolute top-0 left-0 w-full overflow-hidden leading-none z-0">
        <svg
          className="relative block w-[200%] h-[60px] md:h-[80px]"
          data-name="Layer 1"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
        >
          {/* Wave Layer 1 */}
          <path
            d="M0,0 C300,30 600,0 900,20 C1100,30 1200,10 1300,0 L1300,120 L0,120 Z"
            className="fill-primary/5 animate-[marquee-horizontal_20s_linear_infinite]"
          />
          {/* Wave Layer 2 */}
          <path
            d="M0,10 C400,0 800,25 1100,5 C1200,0 1300,15 1400,10 L1400,120 L0,120 Z"
            className="fill-secondary/3 animate-[marquee-reverse_15s_linear_infinite]"
          />
        </svg>
      </div>

      {/* Floating Particles Overlay */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {[...Array(8)].map((_, idx) => {
          const delay = idx * 1.5;
          const left = 10 + idx * 12;
          const size = 3 + (idx % 3) * 2;
          return (
            <div
              key={idx}
              style={{
                left: `${left}%`,
                width: `${size}px`,
                height: `${size}px`,
                animationDelay: `${delay}s`,
                animationDuration: "8s",
              }}
              className="absolute bottom-[-10px] rounded-full bg-primary/20 animate-[float_8s_ease-in-out_infinite] opacity-50 blur-[1px]"
            />
          );
        })}
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          
          {/* Brand Logo & Tagline */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2">
            <div className="flex items-center gap-2 cursor-pointer group" onClick={handleScrollTop}>
              <div className="w-9 h-9 flex items-center justify-center rounded-lg border border-primary/30 bg-primary/5 shadow-[0_0_10px_var(--glow-color)]">
                <span className="font-mono font-bold text-sm text-primary text-glow">AH</span>
              </div>
              <span className="font-mono text-sm tracking-wider text-white/80 font-bold group-hover:text-primary transition-colors">
                AHMED.DEV
              </span>
            </div>
            <p className="text-[10px] font-mono text-white/40 tracking-wider mt-1 uppercase">
              CREATING THE FUTURE ONE SEMICOLON AT A TIME
            </p>
          </div>

          {/* Quick Footer Navigation Links */}
          <div className="flex flex-wrap justify-center gap-6 text-[11px] font-mono text-white/50">
            <a href="#about" className="hover:text-primary transition-colors">ABOUT</a>
            <a href="#skills" className="hover:text-primary transition-colors">SKILLS</a>
            <a href="#projects" className="hover:text-primary transition-colors">PROJECTS</a>
            <a href="#services" className="hover:text-primary transition-colors">SERVICES</a>
            <a href="#contact" className="hover:text-primary transition-colors">CONTACT</a>
          </div>

          {/* Social Icons Stack */}
          <div className="flex items-center gap-4">
            <a
              href="https://github.com/ahmedmuhamedelrashed-create"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/5 bg-white/2 text-white/50 hover:text-primary hover:border-primary/20 transition-all duration-300"
              title="GitHub"
            >
              <Github size={15} />
            </a>
            <a
              href="mailto:ahmedmarraba@gmail.com"
              className="p-2.5 rounded-full border border-white/5 bg-white/2 text-white/50 hover:text-accent hover:border-accent/20 transition-all duration-300"
              title="Email"
            >
              <Mail size={15} />
            </a>
            
            {/* Scroll to Top Arrow */}
            <button
              onClick={handleScrollTop}
              className="p-2.5 rounded-xl border border-primary/20 bg-primary/5 text-primary hover:bg-primary/20 hover:text-white transition-all duration-300 cursor-pointer shadow-[0_0_10px_var(--glow-color)]"
              title="Back to Top"
            >
              <ArrowUp size={15} />
            </button>
          </div>

        </div>

        {/* Copyright info */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8 text-[10px] font-mono text-white/30 text-center">
          <span>&copy; {new Date().getFullYear()} Ahmed Mohamed Rashed. All rights reserved.</span>
          <span>Crafted with ❤️ in Egypt using Next.js 15 &amp; Tailwind CSS</span>
        </div>

      </div>
    </footer>
  );
};
