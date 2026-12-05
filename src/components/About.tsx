"use client";

import React from "react";
import Image from "next/image";
import { useTheme } from "@/context/ThemeContext";
import { User, MapPin, Briefcase, Calendar, Sparkles, Code2, Target } from "lucide-react";
import { motion } from "framer-motion";
import { SUMMARY, TECH_SKILLS, FRONTEND_SKILLS } from "@/data";

export const About: React.FC = () => {
  const { mode } = useTheme();

  return (
    <section id="about" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[300px] h-[300px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-0 bottom-0 w-[250px] h-[250px] rounded-full bg-primary/5 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
            ABOUT ME // الهوية الرقمية
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Digital Identity Card
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: ID Card */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="relative w-full max-w-[360px] aspect-[3/4] rounded-2xl border border-white/10 bg-[#050816]/60 backdrop-blur-md p-5 flex flex-col justify-between overflow-hidden shadow-2xl group"
            >
              {/* Scanline Animation Overlay */}
              <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden rounded-2xl">
                {/* Horizontal Scan Bar */}
                <div className="absolute left-0 w-full h-[3px] bg-gradient-to-r from-transparent via-primary to-transparent opacity-85 shadow-[0_0_10px_var(--glow-color)] animate-scanline" />
                {/* Tech Grid Mask */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.15)_50%)] bg-[size:100%_4px] opacity-40" />
              </div>

              {/* Hologram Corner Brackets */}
              <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-primary/40 rounded-tl" />
              <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-primary/40 rounded-tr" />
              <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-primary/40 rounded-bl" />
              <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-primary/40 rounded-br" />

              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-white/10 pb-3 z-20">
                <div className="flex flex-col">
                  <span className="text-[9px] font-mono text-primary tracking-widest font-bold">SECURE PORTAL ID</span>
                  <span className="text-[11px] font-mono text-white/50 tracking-wider">REF-09438-X</span>
                </div>
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 shadow-[0_0_8px_#10b981]" title="System Online" />
              </div>

              {/* Card Photo (Avatar) */}
              <div className="relative w-full aspect-square rounded-xl border border-white/5 overflow-hidden bg-black/40 my-4 z-20">
                <img
                  src="/assets/avatar.png"
                  alt="Ahmed Mohamed Rashed avatar"
                  className="w-full h-full object-cover filter brightness-90 group-hover:scale-105 transition-transform duration-700"
                />
                
                {/* Overlay Text */}
                <div className="absolute bottom-2 left-3 bg-[#050816]/80 backdrop-blur-md px-2 py-0.5 rounded border border-white/10">
                  <span className="font-mono text-[8px] text-white/70 tracking-widest font-bold">AHMED MOHAMED RASHED</span>
                </div>
              </div>

              {/* Card Footer / Details */}
              <div className="flex flex-col gap-1 z-20">
                <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1">
                  <span className="text-white/40">LOCATION:</span>
                  <span className="text-white font-medium">EGYPT</span>
                </div>
                <div className="flex justify-between items-center text-[10px] font-mono border-b border-white/5 pb-1">
                  <span className="text-white/40">STATUS:</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    ACTIVE FOR FREELANCE
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Sub-Card Core Attributes */}
            <div className="grid grid-cols-3 gap-3 w-full max-w-[360px] mt-6">
              {[
                { icon: <Code2 size={14} />, title: "Focused", desc: "Clean Code", color: "text-primary" },
                { icon: <Sparkles size={14} />, title: "Passionate", desc: "Mobile Apps", color: "text-secondary" },
                { icon: <Target size={14} />, title: "Goal", desc: "Grow & Impact", color: "text-accent" },
              ].map((attr, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center p-3 rounded-xl border border-white/5 bg-white/2 backdrop-blur-sm hover:border-primary/20 transition-all duration-300"
                >
                  <span className={`${attr.color} mb-1 animate-pulse`}>{attr.icon}</span>
                  <span className="text-[10px] font-bold text-white">{attr.title}</span>
                  <span className="text-[8px] text-white/50">{attr.desc}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Bio & Core Info */}
          <div className="lg:col-span-7 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="p-6 md:p-8 rounded-2xl border border-white/5 bg-white/2 backdrop-blur-md relative"
            >
              {/* Backglow glow */}
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary/5 blur-2xl" />

              <h4 className="text-2xl md:text-3xl font-bold text-white mb-6">
                Get to know me!
              </h4>

              <p className="text-white/70 leading-relaxed mb-8 font-light text-sm md:text-base">
                {SUMMARY}
              </p>

              <h5 className="text-sm font-bold text-white mb-3 font-mono uppercase tracking-wider">Technical Skills</h5>
              <div className="flex flex-wrap gap-2 mb-6">
                {TECH_SKILLS.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full text-[11px] border border-white/10 bg-white/5 text-white/70">{t}</span>
                ))}
              </div>
              <h5 className="text-sm font-bold text-white mb-3 font-mono uppercase tracking-wider">Front-End Skills</h5>
              <div className="flex flex-wrap gap-2 mb-8">
                {FRONTEND_SKILLS.map((t) => (
                  <span key={t} className="px-2.5 py-1 rounded-full text-[11px] border border-primary/20 bg-primary/5 text-primary">{t}</span>
                ))}
              </div>

              {/* Data Table */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-white/10 pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg border border-primary/20 bg-primary/5 text-primary">
                    <User size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40 font-mono">NAME</span>
                    <span className="text-sm font-semibold text-white">Ahmed Mohamed Rashed</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg border-secondary/20 bg-secondary/5 text-secondary">
                    <MapPin size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40 font-mono">LOCATION</span>
                    <span className="text-sm font-semibold text-white flex items-center gap-1">
                      Egypt 🇪🇬
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg border-accent/20 bg-accent/5 text-accent">
                    <Briefcase size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40 font-mono">ROLE</span>
                    <span className="text-sm font-semibold text-white">Mobile Developer &amp; Front-End React Developer</span>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg border-highlight/20 bg-highlight/5 text-highlight">
                    <Calendar size={16} />
                  </div>
                  <div className="flex flex-col">
                    <span className="text-xs text-white/40 font-mono">AVAILABILITY</span>
                    <span className="text-sm font-semibold text-white">Open to Freelance &amp; Work</span>
                  </div>
                </div>
              </div>

              {/* Interactive terminal snippet in Dev mode / designer gallery card in designer mode */}
              <div className="mt-8 p-4 rounded-xl border border-white/5 bg-[#02040a]/80 font-mono text-[11px] leading-relaxed relative overflow-hidden select-none">
                <div className="flex items-center gap-1.5 border-b border-white/10 pb-2 mb-3">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                  <span className="text-[10px] text-white/30 ml-2">identity_engine.sh</span>
                </div>
                {mode === "developer" ? (
                  <div className="text-emerald-400">
                    <p><span className="text-primary">$</span> cat ahmed_mohamed_rashed.json</p>
                    <p className="text-white/60">{"{"}</p>
                    <p className="pl-4 text-white/60">"skills": ["Flutter", "Dart", "Android", "React.js"],</p>
                    <p className="pl-4 text-white/60">"tools": ["Firebase", "Bloc", "Git", "Codemagic"],</p>
                    <p className="pl-4 text-white/60">"philosophy": "Build clean, scalable, cross-platform apps"</p>
                    <p className="text-white/60">{"}"}</p>
                    <p className="animate-pulse mt-1"><span className="text-primary">$</span> <span className="w-1.5 h-3 inline-block bg-emerald-400" /></p>
                  </div>
                ) : (
                  <div className="text-purple-400">
                    <p><span className="text-secondary">$</span> run creative_vision.py</p>
                    <p className="text-white/60">📱 Building smooth cross-platform interfaces...</p>
                    <p className="text-white/60">🚀 Executing smooth motions &amp; parallax grids...</p>
                    <p className="text-accent font-semibold">🔮 "Great apps are fast, clean and a joy to use."</p>
                    <p className="animate-pulse mt-1"><span className="text-secondary">$</span> <span className="w-1.5 h-3 inline-block bg-purple-400" /></p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
