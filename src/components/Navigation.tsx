"use client";

import React, { useState, useEffect } from "react";
import { useTheme } from "@/context/ThemeContext";
import { Menu, X, Terminal, Palette, FileText } from "lucide-react";
import { useMousePosition } from "@/hooks/useMousePosition";

interface NavigationProps {
  onOpenResume: () => void;
}

export const Navigation: React.FC<NavigationProps> = ({ onOpenResume }) => {
  const { mode, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const mouse = useMousePosition();

  const navItems = [
    { id: "home", label: "Home", ar: "الرئيسية" },
    { id: "about", label: "About", ar: "من أنا" },
    { id: "skills", label: "Skills", ar: "المهارات" },
    { id: "projects", label: "Projects", ar: "المشاريع" },
    { id: "services", label: "Services", ar: "الخدمات" },
    { id: "contact", label: "Contact", ar: "اتصل بي" },
  ];

  // Track scrolling
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Section spy
      const scrollPosition = window.scrollY + 150;
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 py-4 ${
          scrolled ? "bg-[#050816]/70 backdrop-blur-md border-b border-white/5" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <div
            onClick={() => handleNavClick("home")}
            className="flex items-center gap-2 cursor-pointer group"
          >
            <div className="relative w-10 h-10 flex items-center justify-center rounded-lg border border-primary/20 bg-white/5 overflow-hidden">
              <span className="font-mono font-bold text-lg text-primary text-glow select-none group-hover:scale-110 transition-transform duration-300">
                AH
              </span>
              <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-secondary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
            <span className="hidden sm:inline font-mono font-semibold text-sm tracking-wider text-white/80 group-hover:text-primary transition-colors duration-300">
              AHMED.DEV
            </span>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1.5 px-2 py-1.5 rounded-full border border-white/5 bg-white/5 backdrop-blur-md">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 rounded-full text-xs font-medium tracking-wide uppercase transition-all duration-300 cursor-pointer ${
                  activeSection === item.id
                    ? "text-primary bg-white/5 shadow-[0_0_15px_rgba(255,255,255,0.05)] border border-primary/20"
                    : "text-white/60 hover:text-white hover:bg-white/3"
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Switch & Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Developer / Designer Toggle */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/5 bg-[#02040a]/40">
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all duration-500 cursor-pointer ${
                  mode === "developer"
                    ? "bg-primary/20 text-primary border border-primary/30 font-bold"
                    : "text-white/40 hover:text-white/70"
                }`}
              >
                <Terminal size={12} />
                Dev Mode
              </button>
              <button
                onClick={toggleTheme}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono transition-all duration-500 cursor-pointer ${
                  mode === "designer"
                    ? "bg-secondary/20 text-secondary border border-secondary/30 font-bold"
                    : "text-white/40 hover:text-white/70"
                }`}
              >
                <Palette size={12} />
                Design Mode
              </button>
            </div>

            {/* Interactive Resume Trigger */}
            <button
              onClick={onOpenResume}
              className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary/30 bg-primary/5 hover:bg-primary/10 text-primary hover:text-white text-xs font-semibold tracking-wider uppercase hover:shadow-[0_0_15px_var(--glow-color)] transition-all duration-300 cursor-pointer"
            >
              <FileText size={14} />
              Resume
            </button>
          </div>

          {/* Mobile Menu Buttons */}
          <div className="flex items-center gap-3 md:hidden">
            {/* Toggle Mode Switch Icon */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-primary hover:text-white transition-colors duration-300"
              aria-label="Toggle visual mode"
            >
              {mode === "developer" ? <Terminal size={18} /> : <Palette size={18} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg border border-white/10 bg-white/5 text-white/80 hover:text-white transition-colors duration-300"
              aria-label="Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`fixed inset-0 z-40 bg-[#050816]/95 backdrop-blur-xl md:hidden transition-all duration-500 flex flex-col justify-center items-center gap-6 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <button
          onClick={() => setMobileMenuOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-lg border border-white/10 text-white/80"
        >
          <X size={22} />
        </button>

        <div className="flex flex-col items-center gap-5">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`text-2xl font-semibold tracking-wide uppercase transition-colors duration-300 ${
                activeSection === item.id ? "text-primary text-glow font-bold" : "text-white/60 hover:text-white"
              }`}
            >
              {item.label}
              <span className="block text-center text-xs text-white/30 font-mono mt-1 font-normal">
                {item.ar}
              </span>
            </button>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center gap-4 w-64">
          <button
            onClick={() => {
              toggleTheme();
              setMobileMenuOpen(false);
            }}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-white/10 bg-white/5 text-sm font-mono text-white/80 hover:text-white"
          >
            {mode === "developer" ? (
              <>
                <Palette size={16} className="text-secondary" /> Switch to Design Mode
              </>
            ) : (
              <>
                <Terminal size={16} className="text-primary" /> Switch to Dev Mode
              </>
            )}
          </button>

          <button
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenResume();
            }}
            className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-primary/30 bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider hover:bg-primary/20"
          >
            <FileText size={16} /> Interactive Resume
          </button>
        </div>
      </div>
    </>
  );
};
