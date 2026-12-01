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
    const frame = requestAnimationFrame(() => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(storageKey);
      } catch {
        // Use the system preference when browser storage is unavailable.
      }
      setDark(saved === null ? matchMedia("(prefers-color-scheme: dark)").matches : saved === "dark");
    });
    return () => cancelAnimationFrame(frame);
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
      <div data-appearance={dark ? "dark" : "light"}>{children}</div>
    </ThemeContext.Provider>
  );
}
