"use client";

import React, { useState } from "react";
import { X, User, Briefcase, GraduationCap, Award, FileText, Mail, MapPin, Printer, FolderGit2, Download } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { SUMMARY, TECH_SKILLS, FRONTEND_SKILLS } from "@/data";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type TabType = "profile" | "skills" | "projects" | "experience" | "education";

const GH = "https://github.com/ahmedmuhamedelrashed-create/";
const resumeProjects: { title: string; repo?: string; live: string }[] = [
  { title: "Notes App", repo: "notes_app", live: "https://ahmed-notes-app.web.app/" },
  { title: "Expense Tracker", repo: "expense_tracker", live: "https://ahmed-expense-tracker.web.app/#/expenses" },
  { title: "Recipe App", repo: "recipe_app", live: "https://arraba-recipe-app.web.app/" },
  { title: "E-commerce Shop", repo: "ecommerce_shop_app", live: "https://arraba-shop-app.web.app/#/shop" },
  { title: "Chat App", repo: "chat_app", live: "https://arraba-chat-app.web.app/" },
  { title: "Learnly E-Learning", repo: "learnly_elearning_app", live: "https://arraba-learnly.web.app/#/browse" },
  { title: "Weather App", repo: "weather_app", live: "https://arraba-weather-app.web.app/" },
  { title: "Fitness Tracker", repo: "fitness_tracker", live: "https://arraba-fitness-tracker.web.app/#/plans" },
  { title: "Munjaz", repo: "munjaz-flutter", live: "https://arraba-munjaz.web.app/#/sign-in" },
  { title: "El Delta", live: "https://eldelta-woad.vercel.app/#top" },
  { title: "Global Consultant", live: "https://global-consultant-phi.vercel.app/" },
  { title: "EgySolar", live: "https://egysolar.vercel.app/" },
  { title: "BGAD", live: "https://bgad.vercel.app/" },
  { title: "KH Portfolio", live: "https://khportofolio-six.vercel.app/" },
];

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [activeTab, setActiveTab] = useState<TabType>("profile");

  const handlePrint = () => {
    window.print();
  };

  const tabs = [
    { id: "profile", label: "Profile", icon: <User size={14} /> },
    { id: "skills", label: "Skills Matrix", icon: <Award size={14} /> },
    { id: "projects", label: "Projects", icon: <FolderGit2 size={14} /> },
    { id: "experience", label: "Experience", icon: <Briefcase size={14} /> },
    { id: "education", label: "Education", icon: <GraduationCap size={14} /> },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 print:p-0">
          
          {/* Backdrop overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#050816]/90 backdrop-blur-md print:hidden"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 350 }}
            className="w-full max-w-4xl h-[90vh] md:h-[650px] rounded-2xl border border-white/10 bg-[#050816]/95 backdrop-blur-2xl shadow-2xl relative overflow-hidden flex flex-col z-10 print:h-auto print:border-none print:bg-white print:text-black print:p-0 print:shadow-none"
          >
            
            {/* Header Area */}
            <div className="flex items-center justify-between p-6 border-b border-white/5 bg-[#02040a]/40 print:text-black print:border-black/10">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-lg border border-primary/20 bg-primary/5 text-primary print:border-black/20 print:bg-black/5 print:text-black">
                  <FileText size={18} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white print:text-black">Ahmed Mohamed Rashed</h3>
                  <p className="text-xs text-white/50 font-mono tracking-wider mt-0.5 print:text-black/60">
                    DIGITAL ID: CV-AHMED.M // MOBILE &amp; FRONT-END
                  </p>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 print:hidden">
                <a
                  href="/resume.pdf"
                  download="Ahmed-Mohammed-Rashed-CV.pdf"
                  className="p-2 rounded-lg border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
                  title="Download CV (PDF)"
                >
                  <Download size={14} />
                  Download CV
                </a>
                <button
                  onClick={handlePrint}
                  className="p-2 rounded-lg border border-white/5 hover:border-white/15 bg-white/5 text-white/50 hover:text-white transition-all cursor-pointer flex items-center gap-1.5 text-xs font-mono"
                  title="Print Resume"
                >
                  <Printer size={14} />
                  Print CV
                </button>
                
                <button
                  onClick={onClose}
                  className="p-2 rounded-lg border border-white/5 hover:border-white/15 bg-white/5 text-white/50 hover:text-white transition-all cursor-pointer"
                  title="Close Window"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Print Header Overlay (Hidden in browser view) */}
            <div className="hidden print:block p-8 border-b border-black/15">
              <h1 className="text-3xl font-bold text-black">Ahmed Mohamed Rashed</h1>
              <h2 className="text-xl font-semibold text-gray-700 mt-1">Mobile Developer &amp; Front-End React Developer</h2>
              <div className="flex flex-wrap gap-4 text-xs mt-3 text-gray-600">
                <span className="flex items-center gap-1"><Mail size={12} /> ahmedmarraba@gmail.com</span>
                <span className="flex items-center gap-1"><MapPin size={12} /> Egypt</span>
                <span>GitHub: github.com/ahmedmuhamedelrashed-create</span>
              </div>
            </div>

            {/* Modal Content Pane */}
            <div className="flex-grow flex flex-col md:flex-row overflow-hidden print:overflow-visible print:flex-col">
              
              {/* Tab Navigation (Left Sidebar) */}
              <div className="w-full md:w-60 shrink-0 border-r border-white/5 bg-[#02040a]/20 p-4 flex flex-row md:flex-col gap-1.5 overflow-x-auto md:overflow-x-visible print:hidden">
                {tabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as TabType)}
                    className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-xs font-semibold tracking-wider uppercase transition-all duration-300 w-full whitespace-nowrap cursor-pointer ${
                      activeTab === tab.id
                        ? "bg-primary/10 text-primary border border-primary/20 shadow-[0_0_10px_var(--glow-color)]"
                        : "text-white/40 hover:text-white hover:bg-white/3 border border-transparent"
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Dynamic Content Pane (Right Area) */}
              <div className="flex-grow p-6 overflow-y-auto print:overflow-visible print:p-8 print:text-black">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* PROFILE TAB */}
                    {activeTab === "profile" && (
                      <div className="space-y-5">
                        <div className="border-l-2 border-primary pl-4 py-1">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Summary</h4>
                        </div>
                        <p className="text-xs md:text-sm text-white/70 leading-relaxed font-light print:text-black">
                          {SUMMARY}
                        </p>

                        <div className="border-l-2 border-secondary pl-4 py-1 mt-6">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Personal Info</h4>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-mono">
                          <div className="p-3 rounded-lg border border-white/5 bg-[#02040a]/40 print:border-black/10 print:bg-gray-50">
                            <span className="text-white/40 block print:text-black/60">EMAIL</span>
                            <span className="text-white font-bold mt-1 block print:text-black">ahmedmarraba@gmail.com</span>
                          </div>
                          <div className="p-3 rounded-lg border border-white/5 bg-[#02040a]/40 print:border-black/10 print:bg-gray-50">
                            <span className="text-white/40 block print:text-black/60">LOCATION</span>
                            <span className="text-white font-bold mt-1 block print:text-black">Egypt 🇪🇬</span>
                          </div>
                          <div className="p-3 rounded-lg border border-white/5 bg-[#02040a]/40 print:border-black/10 print:bg-gray-50">
                            <span className="text-white/40 block print:text-black/60">GITHUB</span>
                            <span className="text-white font-bold mt-1 block break-all print:text-black">github.com/ahmedmuhamedelrashed-create</span>
                          </div>
                          <div className="p-3 rounded-lg border border-white/5 bg-[#02040a]/40 print:border-black/10 print:bg-gray-50">
                            <span className="text-white/40 block print:text-black/60">ROLE</span>
                            <span className="text-white font-bold mt-1 block print:text-black">Mobile Developer &amp; Front-End React Developer</span>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* SKILLS MATRIX TAB */}
                    {activeTab === "skills" && (
                      <div className="space-y-6">
                        <div className="border-l-2 border-primary pl-4 py-1">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Skill Matrix</h4>
                        </div>
                        
                        <div className="grid grid-cols-1 gap-6 text-xs">
                          <div className="space-y-2 border border-white/5 p-4 rounded-xl print:border-black/10">
                            <h5 className="font-bold text-primary font-mono border-b border-white/5 pb-2 mb-3">TECHNICAL SKILLS</h5>
                            <div className="flex flex-wrap gap-1.5">
                              {TECH_SKILLS.map((x) => (
                                <span key={x} className="px-2 py-1 rounded border border-white/10 bg-white/5 print:border-black/20 print:bg-gray-100">{x}</span>
                              ))}
                            </div>
                          </div>
                          <div className="space-y-2 border border-white/5 p-4 rounded-xl print:border-black/10">
                            <h5 className="font-bold text-secondary font-mono border-b border-white/5 pb-2 mb-3">FRONT-END SKILLS</h5>
                            <div className="flex flex-wrap gap-1.5">
                              {FRONTEND_SKILLS.map((x) => (
                                <span key={x} className="px-2 py-1 rounded border border-white/10 bg-white/5 print:border-black/20 print:bg-gray-100">{x}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* PROJECTS TAB */}
                    {activeTab === "projects" && (
                      <div className="space-y-5">
                        <div className="border-l-2 border-primary pl-4 py-1">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Projects</h4>
                        </div>
                        <div className="space-y-3">
                          {resumeProjects.map((pr) => (
                            <div key={pr.title} className="p-3 rounded-lg border border-white/5 bg-[#02040a]/40 print:border-black/10 print:bg-gray-50">
                              <h5 className="font-bold text-white print:text-black text-sm">{pr.title}</h5>
                              <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-[11px] font-mono text-white/50 print:text-black/70 break-all">
                                {pr.repo && (
                                  <a href={GH + pr.repo} target="_blank" rel="noopener noreferrer" className="hover:text-primary">
                                    GitHub: {pr.repo}
                                  </a>
                                )}
                                <a href={pr.live} target="_blank" rel="noopener noreferrer" className="hover:text-secondary">
                                  Live: {pr.live.replace("https://", "")}
                                </a>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* EXPERIENCE TAB */}
                    {activeTab === "experience" && (
                      <div className="space-y-5">
                        <div className="border-l-2 border-primary pl-4 py-1">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Work History</h4>
                        </div>

                        <div className="relative border-l border-white/10 pl-6 ml-3 space-y-8 print:border-black/10">
                          {/* Exp 1 */}
                          <div className="relative">
                            <div className="absolute left-[-29px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-[#050816] print:ring-white" />
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h5 className="font-bold text-white print:text-black text-sm md:text-base">Freelance Mobile Developer &amp; Front-End React Developer</h5>
                                <span className="text-[10px] font-mono text-primary uppercase">Self-Employed</span>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 print:text-black/60 shrink-0">2024 - PRESENT</span>
                            </div>
                            <p className="text-xs text-white/60 leading-relaxed font-light mt-3 print:text-black/80">
                              Building Flutter and Android applications and delivering responsive React websites for clients, translating requirements into clean, scalable, user-focused software.
                            </p>
                          </div>

                          {/* Exp 2 */}
                          <div className="relative">
                            <div className="absolute left-[-29px] top-1.5 w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-[#050816] print:ring-white" />
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h5 className="font-bold text-white print:text-black text-sm md:text-base">Personal Portofolio Projects Build</h5>
                                <span className="text-[10px] font-mono text-secondary uppercase">Technical Development</span>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 print:text-black/60 shrink-0">2023 - PRESENT</span>
                            </div>
                            <p className="text-xs text-white/60 leading-relaxed font-light mt-3 print:text-black/80">
                              Publishing Flutter apps with public GitHub repositories and live web builds, covering state management, REST APIs, offline storage, geolocation, and real-time chat.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* EDUCATION TAB */}
                    {activeTab === "education" && (
                      <div className="space-y-5">
                        <div className="border-l-2 border-primary pl-4 py-1">
                          <h4 className="text-lg font-bold text-white print:text-black uppercase tracking-wider font-mono">Academic Profiles</h4>
                        </div>

                        <div className="relative border-l border-white/10 pl-6 ml-3 space-y-8 print:border-black/10">
                          {/* Edu 1 */}
                          <div className="relative">
                            <div className="absolute left-[-29px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary ring-4 ring-[#050816] print:ring-white" />
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h5 className="font-bold text-white print:text-black text-sm md:text-base">Bachelor of Geography (GIS)</h5>
                                <span className="text-[10px] font-mono text-primary uppercase">Faculty of Arts, Assiut University</span>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 print:text-black/60 shrink-0">2010</span>
                            </div>
                            <p className="text-xs text-white/60 leading-relaxed font-light mt-3 print:text-black/80">
                              Specialized in Geographic Information Systems with a focus on spatial analysis and cartography.
                            </p>
                          </div>

                          {/* Edu 2 */}
                          <div className="relative">
                            <div className="absolute left-[-29px] top-1.5 w-2.5 h-2.5 rounded-full bg-secondary ring-4 ring-[#050816] print:ring-white" />
                            <div className="flex justify-between items-start gap-4">
                              <div>
                                <h5 className="font-bold text-white print:text-black text-sm md:text-base">ICDL Certification</h5>
                                <span className="text-[10px] font-mono text-secondary uppercase">Assiut University</span>
                              </div>
                              <span className="text-[10px] font-mono text-white/40 print:text-black/60 shrink-0">2010</span>
                            </div>
                            <p className="text-xs text-white/60 leading-relaxed font-light mt-3 print:text-black/80">
                              International Computer Driving License covering essential digital literacy and computer skills.
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>

            </div>

            {/* Modal Footer (Screen only) */}
            <div className="p-4 border-t border-white/5 bg-[#02040a]/40 text-center text-[10px] font-mono text-white/30 print:hidden">
              System secure connection secured // press ESC or click outside to close
            </div>

          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
