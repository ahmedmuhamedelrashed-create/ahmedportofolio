"use client";

import React, { useState } from "react";
import { ExternalLink } from "lucide-react";
import { Github } from "@/components/icons";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectModal, ProjectCover, Project } from "./ProjectModal";

export const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<"all" | "mobile" | "frontend">("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects: Project[] = [
    {
      title: "Notes App",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "إنشاء وتعديل وحذف، تصنيفات، قفل ملاحظة، بحث",
      technologies: ["Flutter", "Dart"],
      github: "https://github.com/ahmedmuhamedelrashed-create/notes_app",
      demo: "https://ahmed-notes-app.web.app/",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["إنشاء وتعديل وحذف الملاحظات", "تصنيفات", "قفل ملاحظة", "بحث"],
      demoLabel: "Open Live App"
    },
    {
      title: "Expense Tracker",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "تصنيفات، رسوم بيانية، ميزانية شهرية وتنبيهات",
      technologies: ["Flutter", "Dart", "Charts"],
      github: "https://github.com/ahmedmuhamedelrashed-create/expense_tracker",
      demo: "https://ahmed-expense-tracker.web.app/#/expenses",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["تصنيفات", "رسوم بيانية", "ميزانية شهرية", "تنبيهات"],
      demoLabel: "Open Live App"
    },
    {
      title: "Recipe App",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "وصفات من API، بحث وفلترة بالمكونات، مفضلة أوفلاين",
      technologies: ["Flutter", "Dart", "REST API"],
      github: "https://github.com/ahmedmuhamedelrashed-create/recipe_app",
      demo: "https://arraba-recipe-app.web.app/",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["وصفات من API", "بحث وفلترة بالمكونات", "مفضلة أوفلاين"],
      demoLabel: "Open Live App"
    },
    {
      title: "E-commerce Shop",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "منتجات وتصنيفات، سلة، طلبات، تسجيل دخول محلي",
      technologies: ["Flutter", "Dart"],
      github: "https://github.com/ahmedmuhamedelrashed-create/ecommerce_shop_app",
      demo: "https://arraba-shop-app.web.app/#/shop",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["منتجات وتصنيفات", "سلة", "طلبات", "تسجيل دخول محلي"],
      demoLabel: "Open Live App"
    },
    {
      title: "Chat App",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "محادثات فردية، تحديث لحظي، حالة اتصال وعلامات قراءة",
      technologies: ["Flutter", "Dart", "Realtime"],
      github: "https://github.com/ahmedmuhamedelrashed-create/chat_app",
      demo: "https://arraba-chat-app.web.app/",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["محادثات فردية", "تحديث لحظي", "حالة اتصال", "علامات قراءة"],
      demoLabel: "Open Live App"
    },
    {
      title: "Learnly E-Learning",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "كورسات ودروس، اختبارات، تتبع نسبة الإنجاز",
      technologies: ["Flutter", "Dart"],
      github: "https://github.com/ahmedmuhamedelrashed-create/learnly_elearning_app",
      demo: "https://arraba-learnly.web.app/#/browse",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["كورسات ودروس", "اختبارات", "تتبع نسبة الإنجاز"],
      demoLabel: "Open Live App"
    },
    {
      title: "Weather App",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "طقس وتوقعات 7 أيام، بحث عن المدن، مدن مفضلة، موقع الجهاز",
      technologies: ["Flutter", "Dart", "Geolocation"],
      github: "https://github.com/ahmedmuhamedelrashed-create/weather_app",
      demo: "https://arraba-weather-app.web.app/",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["طقس وتوقعات 7 أيام", "بحث عن المدن", "مدن مفضلة", "موقع الجهاز"],
      demoLabel: "Open Live App"
    },
    {
      title: "Fitness Tracker",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "خطط تمرين، تسجيل جلسات، وزن ومؤقت وإحصائيات",
      technologies: ["Flutter", "Dart"],
      github: "https://github.com/ahmedmuhamedelrashed-create/fitness_tracker",
      demo: "https://arraba-fitness-tracker.web.app/#/plans",
      subtitle: "Flutter app — open the live web build or browse the source.",
      features: ["خطط تمرين", "تسجيل جلسات", "وزن ومؤقت", "إحصائيات"],
      demoLabel: "Open Live App"
    },
    {
      title: "Munjaz",
      category: "mobile",
      categoryLabel: "Flutter App",
      description: "إدارة مهام ومشاريع",
      technologies: ["Flutter", "Dart"],
      github: "https://github.com/ahmedmuhamedelrashed-create/munjaz-flutter",
      demo: "https://arraba-munjaz.web.app/#/sign-in",
      subtitle: "Flutter app — open the live web build or browse the source.",
      longDescription: "Demo login: demo@munjaz.app / demo1234. Data is stored in the browser only.",
      features: ["إدارة المهام", "إدارة المشاريع"],
      demoLabel: "Open Live App"
    },
  ];

  const filteredProjects = activeFilter === "all"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  // 3D Tilt Card Event Handlers
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Calculate tilt
    const rotateX = -(y / (box.height / 2)) * 8; // max 8 deg
    const rotateY = (x / (box.width / 2)) * 8;   // max 8 deg
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.01, 1.01, 1.01)`;

    // Shine element movement
    const shine = card.querySelector(".card-shine") as HTMLElement;
    if (shine) {
      const shineX = ((e.clientX - box.left) / box.width) * 100;
      const shineY = ((e.clientY - box.top) / box.height) * 100;
      shine.style.background = `radial-gradient(circle 120px at ${shineX}% ${shineY}%, rgba(255, 255, 255, 0.08), transparent)`;
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    
    const shine = card.querySelector(".card-shine") as HTMLElement;
    if (shine) {
      shine.style.background = "transparent";
    }
  };

  return (
    <section id="projects" className="relative py-24 bg-[#050816] overflow-hidden">
      {/* Background Neon Glows */}
      <div className="absolute top-1/4 left-10 w-[300px] h-[300px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-10 w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-xs font-mono uppercase tracking-widest text-primary mb-2 font-bold">
            PORTFOLIO // معرض الأعمال الرقمية
          </h2>
          <h3 className="text-3xl md:text-5xl font-bold text-white tracking-tight">
            Featured Projects
          </h3>
          <div className="w-12 h-1 bg-gradient-to-r from-primary to-secondary mx-auto mt-4 rounded-full" />
        </div>

        {/* Filters Navbar */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {[
            { id: "all", label: "All Projects" },
            { id: "mobile", label: "Mobile (Flutter)" },
            { id: "frontend", label: "Frontend" },
          ].map((btn) => (
            <button
              key={btn.id}
              onClick={() => {
                if (btn.id === "frontend") {
                  document.getElementById("clients")?.scrollIntoView({ behavior: "smooth" });
                  return;
                }
                setActiveFilter(btn.id as any);
              }}
              className={`px-4 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider transition-all duration-300 border cursor-pointer ${
                activeFilter === btn.id
                  ? "bg-primary/15 text-primary border-primary/30 shadow-[0_0_15px_var(--glow-color)]"
                  : "bg-white/3 text-white/50 border-white/5 hover:text-white hover:bg-white/8"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Projects Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                layout
                className="w-full"
              >
                <div
                  onClick={() => setSelectedProject(project)}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{
                    transition: "transform 0.15s ease-out, box-shadow 0.3s ease",
                  }}
                  className="relative h-full flex flex-col rounded-2xl border border-white/10 bg-[#050816]/50 backdrop-blur-md overflow-hidden shadow-xl group hover:border-primary/30 hover:shadow-[0_0_25px_var(--glow-color)] cursor-pointer"
                >
                  {/* Spotlight shine layer */}
                  <div className="card-shine absolute inset-0 pointer-events-none z-10 transition-opacity duration-300" />
                  
                  {/* Card Corner holographic bracket accents */}
                  <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-primary/20 group-hover:border-primary/60 transition-colors duration-300" />
                  <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-primary/20 group-hover:border-primary/60 transition-colors duration-300" />
                  <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-primary/20 group-hover:border-primary/60 transition-colors duration-300" />
                  <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-primary/20 group-hover:border-primary/60 transition-colors duration-300" />

                  {/* Preview Image Frame */}
                  <div className="relative w-full aspect-[16/10] overflow-hidden bg-black/40 border-b border-white/5">
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover filter brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-700 ease-out"
                      />
                    ) : (
                      <ProjectCover project={project} />
                    )}
                    
                    {/* Category Overlay Tag */}
                    <div className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#050816]/80 backdrop-blur-md border border-white/10">
                      <span className="font-mono text-[9px] text-white/70 tracking-widest uppercase">
                        {project.categoryLabel}
                      </span>
                    </div>
                  </div>

                  {/* Card Text Content */}
                  <div className="p-6 flex flex-col flex-grow">
                    <h4 className="text-xl font-bold text-white mb-2.5 group-hover:text-primary transition-colors duration-300">
                      {project.title}
                    </h4>
                    
                    <p dir="auto" className="text-xs text-white/60 leading-relaxed font-light mb-6 flex-grow">
                      {project.description}
                    </p>

                    {/* Technologies Tags List */}
                    <div className="flex flex-wrap gap-1.5 mb-6">
                      {project.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded text-[9px] font-mono border border-white/5 bg-white/2 text-white/40"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Links Actions */}
                    <div className="flex items-center gap-4 mt-auto pt-4 border-t border-white/5 relative z-20">
                      {project.github && (
                        <a
                          href={project.github}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-[11px] font-mono text-white/50 hover:text-primary transition-colors duration-300"
                        >
                          <Github size={13} />
                          GitHub Link
                        </a>
                      )}
                      
                      {project.demo && (
                        <a
                          href={project.demo}
                          onClick={(e) => e.stopPropagation()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 text-[11px] font-mono text-white/50 hover:text-secondary transition-colors duration-300 ml-auto"
                        >
                          <ExternalLink size={13} />
                          Live Demo Link
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Project Details Modal */}
      <ProjectModal
        project={selectedProject}
        isOpen={selectedProject !== null}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
