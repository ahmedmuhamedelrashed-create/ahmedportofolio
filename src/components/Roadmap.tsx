"use client";

import React from "react";
import { Award, Zap, Code, ShieldCheck, Flame, GitMerge } from "lucide-react";
import { motion } from "framer-motion";

interface Milestone {
  level: string;
  title: string;
  desc: string;
  ar: string;
  icon: React.ReactNode;
  skills: string[];
  status: "Completed" | "In Progress" | "Future Goal";
  statusColor: string;
}

export const Roadmap: React.FC = () => {
  const milestones: Milestone[] = [
    {
      level: "LEVEL 1",
      title: "Learning Fundamentals",
      ar: "أساسيات البرمجة",
      desc: "Mastering HTML5, CSS3, JavaScript ES6+, Dart, object-oriented programming, algorithms, and developer tools workflow.",
      icon: <Code size={18} />,
      skills: ["Algorithms", "OOP", "Git / GitHub", "Dart"],
      status: "Completed",
      statusColor: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    },
    {
      level: "LEVEL 2",
      title: "Frontend Development",
      ar: "تطوير الواجهات الأمامية",
      desc: "Constructing high-performance single page web applications using React.js and Next.js. Styling with Tailwind CSS and coding in TypeScript.",
      icon: <Zap size={18} />,
      skills: ["React.js", "Next.js", "Tailwind CSS", "TypeScript"],
      status: "Completed",
      statusColor: "text-emerald-400 border-emerald-500/20 bg-emerald-500/5",
    },
    {
      level: "LEVEL 3",
      title: "Mobile Development",
      ar: "تطوير تطبيقات الموبايل",
      desc: "Building cross-platform Flutter and Android apps with Bloc and Riverpod, Firebase, payment gateways, and CI/CD delivery.",
      icon: <ShieldCheck size={18} />,
      skills: ["Flutter", "Android", "Firebase", "CI/CD"],
      status: "In Progress",
      statusColor: "text-primary border-primary/20 bg-primary/5",
    },
    {
      level: "LEVEL 4",
      title: "Professional Growth",
      ar: "النمو والتطوير المهني",
      desc: "Delivering freelance assets, optimizing SEO indexes, collaborating on open-source repositories, and scaling apps efficiency.",
      icon: <Flame size={18} />,
      skills: ["Freelance Dev", "Performance", "App Security", "Clean Code"],
      status: "Future Goal",
      statusColor: "text-accent border-accent/20 bg-accent/5",
    },
  ];

  return (
    <section id="roadmap" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background visual element */}
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-96 h-96 rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
            EXPERIENCE TIMELINE // خريطة الطريق
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            My Growth Roadmap
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Roadmap Path */}
        <div className="relative">
          {/* Central Vertical Connector Line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[2px] bg-white/5 -translate-x-1/2 z-0">
            {/* Scroll Glow Line layer */}
            <motion.div
              initial={{ height: 0 }}
              whileInView={{ height: "100%" }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1.5, ease: "easeInOut" }}
              className="w-full bg-gradient-to-b from-primary via-secondary to-accent shadow-[0_0_8px_rgba(0,217,255,0.5)]"
            />
          </div>

          {/* Roadmap Milestones */}
          <div className="space-y-12">
            {milestones.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={idx}
                  className={`flex flex-col md:flex-row items-start md:items-center relative z-10 ${
                    isEven ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Left/Right Card Spacer for Grid */}
                  <div className="w-full md:w-1/2 hidden md:block" />

                  {/* Connecting Node Bubble */}
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                    className="absolute left-4 md:left-1/2 w-8 h-8 rounded-full border border-white/10 bg-[#050816] flex items-center justify-center -translate-x-1/2 shadow-[0_0_15px_rgba(255,255,255,0.05)] group hover:border-primary/40 hover:shadow-[0_0_10px_var(--glow-color)] transition-all duration-300"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  </motion.div>

                  {/* Content Glass Card */}
                  <motion.div
                    initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className={`w-full md:w-[45%] pl-12 md:pl-0 ${
                      isEven ? "md:pr-10 text-left md:text-right" : "md:pl-10 text-left"
                    }`}
                  >
                    <div className="glass-panel p-6 rounded-2xl relative hover:border-primary/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.03)] transition-all duration-300 group">
                      
                      {/* Scanline card glow overlay */}
                      <div className="absolute top-3 right-3 px-2 py-0.5 rounded text-[8px] font-mono border tracking-widest font-semibold uppercase select-none pointer-events-none z-10 w-fit">
                        {item.level}
                      </div>

                      {/* Header icon / title */}
                      <div className={`flex items-center gap-3.5 mb-4 ${isEven ? "md:flex-row-reverse" : ""}`}>
                        <div className="p-2.5 rounded-lg border border-white/5 bg-white/5 text-primary group-hover:text-white group-hover:bg-primary/20 group-hover:border-primary/30 transition-colors duration-300">
                          {item.icon}
                        </div>
                        <div className="flex flex-col">
                          <h4 className="text-lg font-bold text-white tracking-wide group-hover:text-primary transition-colors">
                            {item.title}
                          </h4>
                          <span className="text-[10px] text-white/30 font-mono mt-0.5">
                            {item.ar}
                          </span>
                        </div>
                      </div>

                      {/* Description */}
                      <p className="text-xs text-white/60 leading-relaxed font-light mb-5">
                        {item.desc}
                      </p>

                      {/* Skills listed */}
                      <div className={`flex flex-wrap gap-1.5 mb-5 ${isEven ? "md:justify-end" : ""}`}>
                        {item.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-2 py-0.5 rounded text-[9px] font-mono border border-white/5 bg-white/2 text-white/40"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>

                      {/* Status Tag */}
                      <div className={`flex ${isEven ? "md:justify-end" : ""}`}>
                        <span className={`px-2.5 py-1 rounded-md border text-[9px] font-mono font-bold uppercase tracking-wider ${item.statusColor}`}>
                          {item.status}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
