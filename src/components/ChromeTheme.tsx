"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const storageKey = "header-appearance";
const ThemeContext = createContext({ dark: false, toggleAppearance: () => {} });

export function useChromeTheme() {
  return useContext(ThemeContext);
}

export function ChromeTheme({ children }: { children: ReactNode }) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-color-scheme: dark)");
    function updateAppearance() {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(storageKey);
      } catch {
        // Use the system preference when browser storage is unavailable.
      }
      setDark(saved === "dark" || (saved !== "light" && preference.matches));
    }
    const frame = requestAnimationFrame(updateAppearance);
    preference.addEventListener("change", updateAppearance);
    window.addEventListener("storage", updateAppearance);
    return () => {
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", updateAppearance);
      window.removeEventListener("storage", updateAppearance);
    };
  }, []);

  function toggleAppearance() {
    const next = !dark;
    setDark(next);
    try {
      localStorage.setItem(storageKey, next ? "dark" : "light");
    } catch {
      // The theme still changes when browser storage is unavailable.
    }
  }

  return (
    <ThemeContext.Provider value={{ dark, toggleAppearance }}>
      <div className="app-theme flex min-h-dvh flex-col" data-appearance={dark ? "dark" : "light"}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}
