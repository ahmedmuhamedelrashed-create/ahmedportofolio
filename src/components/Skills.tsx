"use client";

import React, { useState } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Brain, Cpu, Database, Smartphone, X, Server } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Skill {
  name: string;
  category: "mobile" | "frontend";
  level?: number; // Percentage (optional)
  details: string;
  items?: string[]; // Specific technologies inside this planet
  glowColor: string;
  orbitRadius?: number; // Virtual orbital size
  orbitSpeed?: number;
}

export const Skills: React.FC = () => {
  const { mode } = useTheme();
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [activeFilter, setActiveFilter] = useState<"all" | "mobile" | "frontend">("all");

  const skills: Skill[] = [
    // Mobile
    {
      name: "Mobile Platforms",
      category: "mobile",
      details: "The mobile platforms I build for: Flutter, native Android, SwiftUI for iOS (foundational) and Flutter with Unity Engine integration.",
      items: ["Flutter", "Android", "SwiftUI (foundational)", "Unity Engine integration"],
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "Flutter & Dart",
      category: "mobile",
      details: "Cross-platform app development with Flutter and Dart: OOP, functional programming, animations, localization and Flutter flavors.",
      items: ["Flutter", "Dart", "OOP", "Functional Programming (Dart)", "Animation", "Localization", "Flutter Flavors"],
      glowColor: "rgba(84, 197, 248, 0.4)",
    },
    {
      name: "Android",
      category: "mobile",
      details: "Native Android development with Kotlin: asynchronous programming, navigation, dependency injection and local persistence.",
      items: ["Android", "Kotlin Coroutines", "RxJava", "Navigation Component", "Dagger Hilt", "Room"],
      glowColor: "rgba(61, 220, 132, 0.4)",
    },
    {
      name: "SwiftUI (iOS)",
      category: "mobile",
      details: "Foundational knowledge in SwiftUI for building iOS interfaces.",
      items: ["SwiftUI"],
      glowColor: "rgba(255, 138, 61, 0.4)",
    },
    {
      name: "State Management",
      category: "mobile",
      details: "Predictable, testable state handling in Flutter apps.",
      items: ["Bloc", "Provider", "GetX", "Riverpod"],
      glowColor: "rgba(0, 217, 255, 0.4)",
    },
    {
      name: "Architecture & Principles",
      category: "mobile",
      details: "Clean, scalable code organized with proven architectural patterns and engineering principles.",
      items: ["MVVM", "MVC", "MVP", "S.O.L.I.D Principles", "Data Structures & Algorithms", "Dependency Injection (get_it)", "Unit Testing"],
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "Payment Gateways",
      category: "mobile",
      details: "Enterprise-level payment integrations for mobile apps.",
      items: ["Amazon Payfort", "Mada Pay", "MISPay", "Urway", "Tamara", "Tabby", "Geidea"],
      glowColor: "rgba(255, 200, 87, 0.4)",
    },
    {
      name: "Mobile Security",
      category: "mobile",
      details: "Hardening mobile apps against tampering and untrusted environments.",
      items: ["SSL Pinning", "Root/Jailbreak Detection", "App Integrity Checks"],
      glowColor: "rgba(239, 68, 68, 0.4)",
    },
    {
      name: "Networking & APIs",
      category: "mobile",
      details: "Reliable API integration and asynchronous data flow.",
      items: ["API Integration", "Dio", "Http", "Retrofit", "Asynchronous Programming"],
      glowColor: "rgba(56, 189, 248, 0.4)",
    },
    {
      name: "Firebase & Notifications",
      category: "mobile",
      details: "Cloud services, real-time communication and push notifications.",
      items: ["Firebase", "FCM"],
      glowColor: "rgba(250, 204, 21, 0.4)",
    },
    {
      name: "Maps & Deep Links",
      category: "mobile",
      details: "Geolocation features, Google Maps integration and deep linking.",
      items: ["Google Maps", "Geolocation", "Deep Links"],
      glowColor: "rgba(16, 185, 129, 0.4)",
    },
    {
      name: "Flutter + Unity 3D",
      category: "mobile",
      details: "Integrating Flutter apps with Unity Engine for real-time interaction and customization of 3D models directly within mobile apps.",
      items: ["Unity Engine", "Flutter", "3D Models"],
      glowColor: "rgba(255, 77, 157, 0.4)",
    },
    {
      name: "CI/CD & Workflow",
      category: "mobile",
      details: "Automated delivery pipelines and collaborative team workflows.",
      items: ["Fastlane", "Codemagic", "ShoreBird", "Git", "GitHub", "GitLab", "Azure", "Agile (Scrum)"],
      glowColor: "rgba(139, 92, 246, 0.4)",
    },

    // Frontend
    {
      name: "React.js",
      category: "frontend",
      level: 90,
      details: "Building high-performance user interfaces with dynamic states, reusable hooks, and client-side optimization.",
      glowColor: "rgba(0, 217, 255, 0.4)",
      orbitRadius: 100,
      orbitSpeed: 2,
    },
    {
      name: "Next.js",
      category: "frontend",
      level: 85,
      details: "Framework of choice for SSR, static generation, app router layouts, dynamic routing, and SEO optimization.",
      glowColor: "rgba(255, 255, 255, 0.3)",
      orbitRadius: 120,
      orbitSpeed: 1.5,
    },
    {
      name: "Tailwind CSS",
      category: "frontend",
      level: 95,
      details: "Rapid utility-first styling, grid layouts, custom responsive breakpoints, and modern cyberpunk aesthetic design system implementations.",
      glowColor: "rgba(56, 189, 248, 0.4)",
      orbitRadius: 140,
      orbitSpeed: 3,
    },
    {
      name: "TypeScript",
      category: "frontend",
      level: 80,
      details: "Ensuring type safety, robust interfaces, refactoring security, and structural object schemas.",
      glowColor: "rgba(49, 120, 198, 0.4)",
      orbitRadius: 160,
      orbitSpeed: 1.8,
    },
    {
      name: "JavaScript ES6+",
      category: "frontend",
      level: 90,
      details: "Core async programming, promises, DOM API manipulation, storage patterns, and array manipulations.",
      glowColor: "rgba(250, 204, 21, 0.4)",
      orbitRadius: 110,
      orbitSpeed: 2.2,
    },

    {
      name: "Sqflite / Hive / Room",
      category: "mobile",
      details: "Local mobile persistence for Flutter and Android apps, including offline-first data.",
      items: ["Sqflite", "Hive", "Room"],
      glowColor: "rgba(251, 146, 60, 0.4)",
    },
  ];

  const filteredSkills = activeFilter === "all"
    ? skills
    : skills.filter((s) => s.category === activeFilter);

  const getCategoryIcon = (cat: string) => {
    switch (cat) {
      case "mobile":
        return <Smartphone size={16} className="text-primary" />;
      case "frontend":
        return <Cpu size={16} className="text-primary" />;
      case "backend":
        return <Server size={16} className="text-secondary" />;
      case "database":
        return <Database size={16} className="text-highlight" />;
      default:
        return <Brain size={16} />;
    }
  };

  return (
    <section id="skills" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Grid overlay */}
      <div className="absolute inset-0 z-0 digital-grid opacity-30 pointer-events-none" />
      
      {/* Decorative Orbs */}
      <div className="absolute top-1/3 right-0 w-80 h-80 rounded-full bg-secondary/5 blur-[120px]" />
      <div className="absolute bottom-10 left-10 w-96 h-96 rounded-full bg-primary/5 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
            MY SKILLS // المهارات والخبرات
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Technical Galaxy
          </h3>
          <p className="text-xs font-mono text-white/40 mt-2">
            Hover a planet to explore. Click to inspect core specifications.
          </p>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Categories Navigation */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {[
            { id: "all", label: "All Skills" },
            { id: "mobile", label: "Mobile Developer" },
            { id: "frontend", label: "Frontend" },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => setActiveFilter(btn.id as any)}
              className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border cursor-pointer ${
                activeFilter === btn.id
                  ? "bg-primary/10 text-primary border-primary/40 shadow-[0_0_15px_var(--glow-color)]"
                  : "bg-white/3 text-white/60 border-white/5 hover:text-white hover:bg-white/8"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Skills Galaxy Layout (Floating CSS Grid) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 md:gap-8 justify-items-center">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, index) => {
              // Floating speed/delay mapping
              const delay = (index % 5) * 0.15;
              const duration = 4 + (index % 3) * 1.5;

              return (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  layout
                  className="w-full max-w-[170px]"
                >
                  <motion.div
                    animate={{
                      y: [0, -8, 0],
                    }}
                    transition={{
                      duration: duration,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: delay,
                    }}
                    onClick={() => setSelectedSkill(skill)}
                    style={{
                      boxShadow: `0 4px 20px -8px ${skill.glowColor}`,
                    }}
                    className="flex flex-col items-center justify-center aspect-square rounded-2xl border border-white/5 bg-white/2 backdrop-blur-md p-4 cursor-pointer hover:scale-105 hover:border-white/20 transition-all duration-300 relative group"
                  >
                    {/* Inner glowing aura */}
                    <div
                      style={{ backgroundColor: skill.glowColor }}
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-300 blur-md"
                    />

                    {/* Badge Icon */}
                    <div className="p-3.5 rounded-full border border-white/5 bg-white/5 mb-3.5 text-white/80 group-hover:text-primary group-hover:border-primary/20 transition-colors duration-300">
                      {getCategoryIcon(skill.category)}
                    </div>

                    <span className="text-xs font-semibold text-white/90 group-hover:text-white transition-colors text-center font-mono">
                      {skill.name}
                    </span>
                    
                    {/* Tiny stats visual on hover */}
                    {skill.level !== undefined && (
                      <div className="w-10 h-1 bg-white/5 rounded-full mt-3 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-primary to-secondary transition-all duration-500"
                          style={{ width: `${skill.level}%` }}
                        />
                      </div>
                    )}
                  </motion.div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Skill Detail Modal */}
        <AnimatePresence>
          {selectedSkill && (
            <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedSkill(null)}
                className="absolute inset-0 bg-[#050816]/85 backdrop-blur-md"
              />

              {/* Modal Box */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                transition={{ type: "spring", damping: 25, stiffness: 350 }}
                className="w-full max-w-[480px] max-h-[90vh] overflow-y-auto rounded-2xl border border-white/10 bg-[#050816]/90 backdrop-blur-xl p-6 relative overflow-hidden shadow-2xl z-10"
              >
                {/* Close Button */}
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-lg border border-white/5 hover:border-white/15 bg-white/5 text-white/50 hover:text-white transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>

                {/* Accent glow corner */}
                <div
                  style={{ backgroundColor: selectedSkill.glowColor }}
                  className="absolute -top-24 -left-24 w-48 h-48 rounded-full blur-[60px] opacity-30"
                />

                {/* Modal Content */}
                <div className="flex items-start gap-4 mb-6">
                  <div className="p-3.5 rounded-xl border border-white/10 bg-white/5 text-primary">
                    {getCategoryIcon(selectedSkill.category)}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[10px] font-mono tracking-widest text-white/40 uppercase">
                      {selectedSkill.category} core planet
                    </span>
                    <h4 className="text-2xl font-bold text-white tracking-wide">
                      {selectedSkill.name}
                    </h4>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Progress / Level */}
                  {selectedSkill.level !== undefined && (
                  <div>
                    <div className="flex justify-between items-center text-xs font-mono mb-2">
                      <span className="text-white/50">COORDINATE MASTERY // التمكن</span>
                      <span className="text-primary font-bold">{selectedSkill.level}%</span>
                    </div>
                    <div className="w-full h-2.5 bg-[#02040a] rounded-full p-[1px] border border-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${selectedSkill.level}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="h-full rounded-full bg-gradient-to-r from-primary to-secondary"
                      />
                    </div>
                  </div>
                  )}

                  {/* Details Description */}
                  <div>
                    <h5 className="text-[10px] font-mono tracking-wider text-white/30 uppercase mb-2">
                      SPECS &amp; EXTRAS // المواصفات والاستخدام
                    </h5>
                    <p className="text-sm text-white/70 leading-relaxed font-light bg-white/2 border border-white/5 p-4 rounded-xl">
                      {selectedSkill.details}
                    </p>
                  </div>

                  {/* Included technologies */}
                  {selectedSkill.items && selectedSkill.items.length > 0 && (
                    <div>
                      <h5 className="text-[10px] font-mono tracking-wider text-white/30 uppercase mb-2">
                        INCLUDES // يشمل
                      </h5>
                      <div className="flex flex-wrap gap-1.5">
                        {selectedSkill.items.map((item) => (
                          <span
                            key={item}
                            className="px-2.5 py-1 rounded border border-white/10 bg-white/5 text-[11px] font-mono text-white/80"
                          >
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Modal Footer */}
                <div className="flex justify-end mt-6 border-t border-white/5 pt-4">
                  <button
                    onClick={() => setSelectedSkill(null)}
                    className="px-5 py-2 rounded-lg border border-primary/20 bg-primary/5 text-primary hover:bg-primary/10 hover:text-white text-xs font-mono uppercase tracking-wider transition-colors duration-300 cursor-pointer"
                  >
                    Close Specs // إغلاق
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
