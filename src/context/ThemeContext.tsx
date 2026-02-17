"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { themes, Theme } from "@/lib/themes";

type ThemeContextType = {
  theme: Theme;
  setTheme: (id: string) => void;
  availableThemes: Theme[];
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(
    themes.find((t) => t.id === "devly_light") || themes[0]
  );
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const storedThemeId = window.localStorage.getItem("theme");
    const initialTheme =
      themes.find((t) => t.id === storedThemeId) ||
      themes.find((t) => t.id === "devly_light") ||
      themes[0];
    setCurrentTheme(initialTheme);
    applyTheme(initialTheme, false); // No animation on initial load
  }, []);

  const applyTheme = (theme: Theme, animate = true) => {
    const root = document.documentElement;

    if (animate) {
      document.body.classList.add("theme-transition");
      // Remove class after transition
      setTimeout(() => {
        document.body.classList.remove("theme-transition");
      }, 300);
    }

    // Set CSS variables
    Object.entries(theme.colors).forEach(([key, value]) => {
      root.style.setProperty(`--theme-${key}`, value);
    });

    // Handle dark mode class
    if (theme.type === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  };

  const handleSetTheme = (id: string) => {
    const newTheme = themes.find((t) => t.id === id);
    if (newTheme) {
      setCurrentTheme(newTheme);
      window.localStorage.setItem("theme", id);
      applyTheme(newTheme, true);
    }
  };

  if (!mounted) {
    return <>{children}</>;
  }

  return (
    <ThemeContext.Provider
      value={{
        theme: currentTheme,
        setTheme: handleSetTheme,
        availableThemes: themes,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
}
