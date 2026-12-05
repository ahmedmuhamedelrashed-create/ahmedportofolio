"use client";
import React, { useEffect } from "react";
import { X, ExternalLink, Cpu, ShieldAlert, CheckCircle2, Calendar, User2, Workflow, Smartphone, Globe } from "lucide-react";
import { Github } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";

// Gradient cover used when a project has no screenshot
export const ProjectCover: React.FC<{ project: Project; className?: string }> = ({ project, className = "" }) => {
  const Icon = project.category === "mobile" ? Smartphone : Globe;
  const gradient =
    project.category === "mobile"
      ? "from-primary/25 via-[#050816] to-secondary/25"
      : "from-secondary/25 via-[#050816] to-accent/25";
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${gradient} ${className}`}>
      <Icon size={40} className="text-white/70" />
      <span className="font-mono text-xs tracking-widest text-white/50 uppercase px-4 text-center">{project.title}</span>
    </div>
  );
};

export interface Project {
  title: string;
  category: "mobile" | "frontend";
  categoryLabel: string;
  description: string;
  technologies: string[];
  image?: string;
  github?: string;
  demo?: string;
  subtitle?: string;
  longDescription?: string;
  features?: string[];
  challenges?: string;
  demoLabel?: string;
}

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, isOpen, onClose }) => {
  // Listen for Escape key to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!project) return null;

  // Determine glow color theme based on project category
  const getThemeColors = () => {
    switch (project.category) {
      case "mobile":
        return {
          glow: "shadow-[0_0_30px_rgba(0,217,255,0.15)] border-primary/20",
          text: "text-primary",
          bg: "bg-primary/5",
          accent: "#00D9FF",
        };
      case "frontend":
        return {
          glow: "shadow-[0_0_30px_rgba(139,92,246,0.15)] border-secondary/20",
          text: "text-secondary",
          bg: "bg-secondary/5",
          accent: "#8B5CF6",
        };
      default:
        return {
          glow: "shadow-[0_0_30px_rgba(255,77,157,0.15)] border-highlight/20",
          text: "text-highlight",
          bg: "bg-highlight/5",
          accent: "#FF4D9D",
        };
    }
  };

  const colors = getThemeColors();

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-hidden">
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050816]/90 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            style={{ borderColor: colors.accent + "20" }}
            className={`w-full max-w-4xl h-[90vh] rounded-2xl border bg-[#050816]/95 backdrop-blur-2xl ${colors.glow} flex flex-col z-10 overflow-hidden relative`}
          >
            {/* Hologram Corner Brackets */}
            <div style={{ borderColor: colors.accent + "40" }} className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 rounded-tl pointer-events-none" />
            <div style={{ borderColor: colors.accent + "40" }} className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 rounded-tr pointer-events-none" />
            <div style={{ borderColor: colors.accent + "40" }} className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 rounded-bl pointer-events-none" />
            <div style={{ borderColor: colors.accent + "40" }} className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 rounded-br pointer-events-none" />

            {/* Header / Close action */}
            <div className="flex items-center justify-between p-5 border-b border-white/5 bg-[#02040a]/40">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="font-mono text-[10px] text-white/40 tracking-wider">PROJECT DEPLOYED // DETAIL PANEL</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 rounded-lg border border-white/5 hover:border-white/15 bg-white/5 text-white/50 hover:text-white transition-all cursor-pointer"
                title="Close"
              >
                <X size={15} />
              </button>
            </div>

            {/* Scrollable Content Body */}
            <div className="flex-grow overflow-y-auto custom-scrollbar">
              {/* Image Banner Header */}
              <div className="relative w-full aspect-[21/9] sm:aspect-[24/9] overflow-hidden bg-black/40 border-b border-white/5">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover filter brightness-75"
                  />
                ) : (
                  <ProjectCover project={project} />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-[#050816]/40 to-transparent" />
                
                {/* Float Titles */}
                <div className="absolute bottom-4 left-6 right-6">
                  <span className={`font-mono text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded border border-white/10 bg-[#050816]/80 backdrop-blur-md ${colors.text}`}>
                    {project.categoryLabel}
                  </span>
                  <h3 className="text-xl sm:text-3xl font-bold text-white mt-2 tracking-tight">
                    {project.title}
                  </h3>
                  {project.subtitle && (
                    <p className="text-xs sm:text-sm text-white/60 font-light mt-1">
                      {project.subtitle}
                    </p>
                  )}
                </div>
              </div>

              {/* Main Info Columns */}
              <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
                
                {/* Left Side: Story & Features (8 cols) */}
                <div className="lg:col-span-8 space-y-6">
                  
                  {/* Detailed Description */}
                  {project.longDescription && (
                    <div className="space-y-3">
                      <div className="flex items-center gap-2 border-l-2 border-white/20 pl-3">
                        <Workflow size={15} className={colors.text} />
                        <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 font-bold">
                          Project Overview // نظرة عامة
                        </h4>
                      </div>
                      <p className="text-xs sm:text-sm text-white/70 leading-relaxed font-light">
                        {project.longDescription}
                      </p>
                    </div>
                  )}

                  {/* Key Features */}
                  {project.features && project.features.length > 0 && (
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 border-l-2 border-white/20 pl-3">
                        <CheckCircle2 size={15} className={colors.text} />
                        <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 font-bold">
                          Key Capabilities // الميزات الرئيسية
                        </h4>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feat, i) => (
                          <div key={i} className="flex gap-2.5 items-start p-3 rounded-lg border border-white/5 bg-white/2">
                            <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0`} style={{ backgroundColor: colors.accent }} />
                            <span dir="auto" className="text-xs text-white/70 leading-relaxed font-light">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Challenges and Solutions */}
                  {project.challenges && (
                    <div className="space-y-3 p-4 rounded-xl border border-dashed border-white/10 bg-white/1">
                      <div className="flex items-center gap-2">
                        <ShieldAlert size={15} className="text-yellow-500 animate-pulse" />
                        <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 font-bold">
                          Engineering Challenges // التحديات البرمجية
                        </h4>
                      </div>
                      <p className="text-xs text-white/60 leading-relaxed font-light">
                        {project.challenges}
                      </p>
                    </div>
                  )}

                </div>

                {/* Right Side: Tech Stack & Metadata & Actions (4 cols) */}
                <div className="lg:col-span-4 space-y-6">
                  
                  {/* Action Buttons */}
                  <div className="flex flex-col gap-2.5">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3 px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-xs font-semibold font-mono uppercase tracking-wider flex items-center justify-center gap-2 text-white hover:border-white/30 transition-all"
                      >
                        <Github size={14} />
                        Source Code
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        style={{
                          backgroundColor: colors.accent + "15",
                          borderColor: colors.accent + "40",
                          boxShadow: `0 0 10px ${colors.accent}10`,
                        }}
                        className={`w-full py-3 px-4 rounded-xl border text-xs font-semibold font-mono uppercase tracking-wider flex items-center justify-center gap-2 hover:bg-white/5 transition-all text-white`}
                      >
                        <ExternalLink size={14} />
                        {project.demoLabel || "Live Showcase"}
                      </a>
                    )}
                  </div>

                  {/* Technology Tags */}
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 border-l-2 border-white/20 pl-3">
                      <Cpu size={14} className={colors.text} />
                      <h4 className="text-xs font-mono uppercase tracking-widest text-white/80 font-bold">
                        Technologies // التقنيات المستخدمة
                      </h4>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-md text-[10px] font-mono border border-white/10 bg-white/3 text-white/60 hover:text-white transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Metadata Specs */}
                  <div className="p-4 rounded-xl border border-white/5 bg-[#02040a]/40 space-y-3 text-[11px] font-mono">
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="text-white/40">ENGINE ROLE</span>
                      <span className="text-white font-medium">Developer &amp; Art Dir.</span>
                    </div>
                    <div className="flex justify-between items-center pb-2 border-b border-white/5">
                      <span className="text-white/40">LOCATION</span>
                      <span className="text-white font-medium">Remote Work</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white/40">SYSTEM LEVEL</span>
                      <span className="text-emerald-400 font-bold flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                        STABLE STACK
                      </span>
                    </div>
                  </div>

                </div>

              </div>
            </div>

            {/* Footer lock label */}
            <div className="p-4 border-t border-white/5 bg-[#02040a]/40 text-center text-[9px] font-mono text-white/25">
              Secure transmission completed // Press ESC or click outside to dismiss details
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
