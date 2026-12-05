"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type ThemeMode = "developer" | "designer";

interface ThemeContextType {
  mode: ThemeMode;
  toggleTheme: () => void;
  setMode: (mode: ThemeMode) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [mode, setModeState] = useState<ThemeMode>("developer");

  useEffect(() => {
    // Read saved preference or default to developer
    const savedMode = localStorage.getItem("portfolio-theme-mode") as ThemeMode;
    if (savedMode === "developer" || savedMode === "designer") {
      setModeState(savedMode);
    }
  }, []);

  useEffect(() => {
    // Sync class on documentElement for styling
    const root = document.documentElement;
    if (mode === "developer") {
      root.classList.remove("theme-designer");
      root.classList.add("theme-developer");
    } else {
      root.classList.remove("theme-developer");
      root.classList.add("theme-designer");
    }
    localStorage.setItem("portfolio-theme-mode", mode);
  }, [mode]);

  const toggleTheme = () => {
    setModeState((prev) => (prev === "developer" ? "designer" : "developer"));
  };

  const setMode = (newMode: ThemeMode) => {
    setModeState(newMode);
  };

  return (
    <ThemeContext.Provider value={{ mode, toggleTheme, setMode }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
